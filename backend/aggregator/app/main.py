import asyncio
import json
import os
from datetime import datetime
from typing import Dict, Any, List

from aiokafka import AIOKafkaConsumer
from clickhouse_driver.client import Client as ClickHouseClient
from loguru import logger
from tenacity import retry, stop_after_attempt, wait_exponential

# Configuration
KAFKA_BOOTSTRAP_SERVERS = os.getenv("KAFKA_BOOTSTRAP_SERVERS", "localhost:9092")
KAFKA_EVENTS_TOPIC = os.getenv("KAFKA_EVENTS_TOPIC", "analytics_events")
KAFKA_CONSUMER_GROUP = os.getenv("KAFKA_CONSUMER_GROUP", "aggregator-service")
CLICKHOUSE_HOST = os.getenv("CLICKHOUSE_HOST", "localhost")
CLICKHOUSE_PORT = int(os.getenv("CLICKHOUSE_PORT", "9000"))
CLICKHOUSE_USER = os.getenv("CLICKHOUSE_USER", "default")
CLICKHOUSE_PASSWORD = os.getenv("CLICKHOUSE_PASSWORD", "")
CLICKHOUSE_DATABASE = os.getenv("CLICKHOUSE_DATABASE", "analytics")

# Initialize ClickHouse client
@retry(stop=stop_after_attempt(5), wait=wait_exponential(multiplier=1, min=1, max=10))
def get_clickhouse_client() -> ClickHouseClient:
    return ClickHouseClient(
        host=CLICKHOUSE_HOST,
        port=CLICKHOUSE_PORT,
        user=CLICKHOUSE_USER,
        password=CLICKHOUSE_PASSWORD,
        database=CLICKHOUSE_DATABASE
    )

# Create ClickHouse tables if they don't exist
def ensure_clickhouse_tables():
    client = get_clickhouse_client()
    
    # Create database if not exists
    client.execute(f"CREATE DATABASE IF NOT EXISTS {CLICKHOUSE_DATABASE}")
    
    # Create events table
    client.execute("""
    CREATE TABLE IF NOT EXISTS events (
        event_id String,
        user_id String,
        project_id String,
        event String,
        timestamp DateTime,
        received_at DateTime,
        props String,  -- JSON string
        date Date DEFAULT toDate(timestamp)
    ) ENGINE = MergeTree()
    PARTITION BY toYYYYMM(timestamp)
    ORDER BY (project_id, event, timestamp)
    SETTINGS index_granularity = 8192
    """)
    
    # Create daily aggregated events table
    client.execute("""
    CREATE TABLE IF NOT EXISTS daily_events (
        project_id String,
        event String,
        date Date,
        count UInt64
    ) ENGINE = SummingMergeTree()
    PARTITION BY toYYYYMM(date)
    ORDER BY (project_id, event, date)
    SETTINGS index_granularity = 8192
    """)
    
    # Create hourly aggregated events table
    client.execute("""
    CREATE TABLE IF NOT EXISTS hourly_events (
        project_id String,
        event String,
        hour DateTime,
        count UInt64
    ) ENGINE = SummingMergeTree()
    PARTITION BY toYYYYMM(hour)
    ORDER BY (project_id, event, hour)
    SETTINGS index_granularity = 8192
    """)
    
    logger.info("ClickHouse tables created or already exist")

# Process events and insert into ClickHouse
async def process_events(events: List[Dict[str, Any]]):
    if not events:
        return
    
    client = get_clickhouse_client()
    
    # Prepare data for insertion
    rows = []
    for event_data in events:
        # Extract fields
        event_id = event_data.get("event_id", "")
        user_id = event_data.get("user_id", "")
        project_id = event_data.get("project_id", "")
        event_name = event_data.get("event", "")
        timestamp = event_data.get("timestamp", datetime.utcnow().isoformat())
        received_at = event_data.get("received_at", datetime.utcnow().isoformat())
        props = json.dumps(event_data.get("props", {}))
        
        # Convert ISO timestamps to datetime objects
        if isinstance(timestamp, str):
            timestamp = datetime.fromisoformat(timestamp.replace("Z", "+00:00"))
        if isinstance(received_at, str):
            received_at = datetime.fromisoformat(received_at.replace("Z", "+00:00"))
        
        rows.append((
            event_id,
            user_id,
            project_id,
            event_name,
            timestamp,
            received_at,
            props
        ))
    
    # Insert into events table
    client.execute(
        "INSERT INTO events (event_id, user_id, project_id, event, timestamp, received_at, props) VALUES",
        rows
    )
    
    logger.info(f"Inserted {len(rows)} events into ClickHouse")

# Kafka consumer
async def consume_events():
    consumer = AIOKafkaConsumer(
        KAFKA_EVENTS_TOPIC,
        bootstrap_servers=KAFKA_BOOTSTRAP_SERVERS,
        group_id=KAFKA_CONSUMER_GROUP,
        auto_offset_reset="earliest",
        enable_auto_commit=False,
        max_poll_records=500,
    )
    
    try:
        await consumer.start()
        logger.info(f"Started consuming from {KAFKA_EVENTS_TOPIC}")
        
        batch = []
        last_commit_time = datetime.utcnow()
        
        async for msg in consumer:
            try:
                # Parse message
                event_data = json.loads(msg.value.decode("utf-8"))
                batch.append(event_data)
                
                # Process batch when it reaches 100 events or every 5 seconds
                current_time = datetime.utcnow()
                if len(batch) >= 100 or (current_time - last_commit_time).total_seconds() >= 5:
                    await process_events(batch)
                    await consumer.commit()
                    batch = []
                    last_commit_time = current_time
            
            except Exception as e:
                logger.error(f"Error processing message: {e}")
    
    finally:
        await consumer.stop()

# Aggregate data for dashboards
async def aggregate_data():
    while True:
        try:
            client = get_clickhouse_client()
            
            # Aggregate daily events
            client.execute("""
            INSERT INTO daily_events (project_id, event, date, count)
            SELECT 
                project_id,
                event,
                date,
                count() as count
            FROM events
            WHERE date >= today() - 7 AND date < today()
            GROUP BY project_id, event, date
            """)
            
            # Aggregate hourly events
            client.execute("""
            INSERT INTO hourly_events (project_id, event, hour, count)
            SELECT 
                project_id,
                event,
                toStartOfHour(timestamp) as hour,
                count() as count
            FROM events
            WHERE timestamp >= now() - INTERVAL 1 DAY
            GROUP BY project_id, event, hour
            """)
            
            logger.info("Aggregated event data for dashboards")
        
        except Exception as e:
            logger.error(f"Error aggregating data: {e}")
        
        # Run every hour
        await asyncio.sleep(3600)

# Main function
async def main():
    # Ensure ClickHouse tables exist
    ensure_clickhouse_tables()
    
    # Start tasks
    await asyncio.gather(
        consume_events(),
        aggregate_data()
    )

if __name__ == "__main__":
    logger.info("Starting InsightBoard Aggregator Service")
    asyncio.run(main())