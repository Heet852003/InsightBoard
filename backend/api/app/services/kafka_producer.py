import asyncio
from aiokafka import AIOKafkaProducer
from typing import Optional
from tenacity import retry, stop_after_attempt, wait_exponential

from app.core.config import settings

# Global producer instance
_kafka_producer: Optional[AIOKafkaProducer] = None

@retry(stop=stop_after_attempt(5), wait=wait_exponential(multiplier=1, min=1, max=10))
async def get_kafka_producer() -> AIOKafkaProducer:
    """
    Get or create a Kafka producer instance
    """
    global _kafka_producer
    
    if _kafka_producer is None:
        _kafka_producer = AIOKafkaProducer(
            bootstrap_servers=settings.KAFKA_BOOTSTRAP_SERVERS,
            enable_idempotence=True,  # Ensure exactly-once delivery
            acks="all",  # Wait for all replicas to acknowledge
            compression_type="gzip",  # Compress messages
            max_batch_size=16384,  # 16KB batches
            linger_ms=100,  # Wait up to 100ms to batch messages
        )
        
        await _kafka_producer.start()
    
    return _kafka_producer