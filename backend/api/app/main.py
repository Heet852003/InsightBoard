from fastapi import FastAPI, Depends, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
import json
import time
import uuid
from datetime import datetime
import asyncio

from app.core.config import settings
from app.api.deps import get_current_user, RateLimiter
from app.services.kafka_producer import get_kafka_producer
from app.services.redis import get_redis

app = FastAPI(
    title="InsightBoard API",
    description="Event ingestion API for InsightBoard analytics platform",
    version="0.1.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class EventProperty(BaseModel):
    """Properties for an analytics event"""
    class Config:
        extra = "allow"  # Allow arbitrary properties

class Event(BaseModel):
    """Single analytics event"""
    user_id: str
    event: str
    timestamp: Optional[datetime] = Field(default_factory=lambda: datetime.utcnow())
    props: Optional[Dict[str, Any]] = Field(default_factory=dict)

class EventBatch(BaseModel):
    """Batch of analytics events"""
    events: List[Event]

# Routes
@app.get("/")
async def read_root():
    return {"message": "Welcome to InsightBoard API"}

@app.post("/track", status_code=status.HTTP_202_ACCEPTED)
async def track_events(
    events_batch: EventBatch,
    request: Request,
    current_user = Depends(get_current_user),
    rate_limiter: RateLimiter = Depends(RateLimiter(limit=100, window=60)),  # 100 requests per minute
    kafka_producer = Depends(get_kafka_producer)
):
    """Track a batch of events"""
    # Apply rate limiting
    await rate_limiter(request)
    
    # Process events
    for event in events_batch.events:
        # Add metadata
        event_data = event.dict()
        event_data["project_id"] = current_user.get("project_id")
        event_data["received_at"] = datetime.utcnow().isoformat()
        event_data["event_id"] = str(uuid.uuid4())
        
        # Send to Kafka
        await kafka_producer.send_and_wait(
            topic=settings.KAFKA_EVENTS_TOPIC,
            value=json.dumps(event_data).encode("utf-8"),
            key=event.user_id.encode("utf-8")
        )
    
    return {"message": f"Processed {len(events_batch.events)} events"}

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

# Startup and shutdown events
@app.on_event("startup")
async def startup_event():
    # Initialize services
    redis = await get_redis()
    kafka_producer = await get_kafka_producer()

@app.on_event("shutdown")
async def shutdown_event():
    # Close connections
    redis = await get_redis()
    await redis.close()
    
    kafka_producer = await get_kafka_producer()
    await kafka_producer.stop()