from app.db.session import SessionLocal
from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from app.core.security import verify_token
from app.core.redis_client import redis_client

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()




security = HTTPBearer()

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    payload = verify_token(token)

    if payload is None:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    # Check Redis
    if not redis_client.exists(token):
        raise HTTPException(status_code=401, detail="Token expired or logged out")

    return payload