from fastapi import APIRouter, Depends, HTTPException,Header
from sqlalchemy.orm import Session
# from app.schemas.api_schemas import LoginRequest
from app.services.crud_service import authenticate_user
from app.db.session import get_db
from app.core.security import create_access_token,LoginRequest
from app.core.redis_client import redis_client


router = APIRouter()

@router.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = authenticate_user(db, request.email, request.password)

    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token({"sub": user.email})

    # Store token in Redis
    redis_client.setex(token, 1800, user.email)

    return {
        "access_token": token,
        "token_type": "bearer"
    }

@router.post("/refresh")
def refresh_token(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Token missing")

    old_token = authorization.replace("Bearer ", "")

    # Check token in Redis
    email = redis_client.get(old_token)

    if not email:
        raise HTTPException(status_code=401, detail="Invalid or expired token")

    # Create new token
    new_token = create_access_token({"sub": email})

    # Store new token and delete old token
    redis_client.setex(new_token, 1800, email)
    redis_client.delete(old_token)

    return {
        "access_token": new_token,
        "token_type": "bearer"
    }

@router.post("/logout")
def logout(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Token missing")

    token = authorization.replace("Bearer ", "")

    # Remove token from Redis
    redis_client.delete(token)

    return {"message": "Logged out successfully"}


@router.get("/check")
def check():
    return {"status": "Router is working"}