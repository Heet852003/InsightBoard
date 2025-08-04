import redis.asyncio as redis
from typing import Optional
from tenacity import retry, stop_after_attempt, wait_exponential

from app.core.config import settings

# Global Redis instance
_redis_client: Optional[redis.Redis] = None

@retry(stop=stop_after_attempt(5), wait=wait_exponential(multiplier=1, min=1, max=10))
async def get_redis() -> redis.Redis:
    """
    Get or create a Redis client instance
    """
    global _redis_client
    
    if _redis_client is None:
        _redis_client = redis.from_url(
            settings.REDIS_URL,
            encoding="utf-8",
            decode_responses=True
        )
        
        # Test connection
        await _redis_client.ping()
    
    return _redis_client