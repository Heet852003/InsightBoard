from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from pydantic import ValidationError
from datetime import datetime, timedelta
import time

from app.core.config import settings
from app.services.redis import get_redis

# Security
security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Validate the token and return the current user
    """
    try:
        token = credentials.credentials
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=["HS256"]
        )
        
        # Check if token has expired
        if payload.get("exp") < time.time():
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token has expired",
                headers={"WWW-Authenticate": "Bearer"},
            )
        
        # Return user info from token
        return {
            "user_id": payload.get("sub"),
            "project_id": payload.get("project_id"),
            "role": payload.get("role"),
        }
    except (JWTError, ValidationError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

class RateLimiter:
    """
    Rate limiter using Redis
    """
    def __init__(self, limit: int, window: int):
        self.limit = limit  # Number of requests
        self.window = window  # Time window in seconds
    
    async def __call__(self, request: Request):
        # Get client IP
        client_ip = request.client.host
        redis = await get_redis()
        
        # Create a sliding window key
        key = f"ratelimit:{client_ip}:{int(time.time() // self.window)}"
        
        # Increment the counter
        current = await redis.incr(key)
        
        # Set expiry if this is the first request in this window
        if current == 1:
            await redis.expire(key, self.window)
        
        # Check if limit exceeded
        if current > self.limit:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Rate limit exceeded. Try again in {self.window} seconds."
            )
        
        return True