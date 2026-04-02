from datetime import datetime, timedelta
from jose import JWTError, jwt

SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except JWTError:
        return None
    

from pydantic import BaseModel,EmailStr
from typing import Dict, Any, Optional
class QueryOutput(BaseModel):
    filters: Optional[Dict[str, Any]] = None
    sort_col: Optional[Dict[str, Any]] = None
    limit: Optional[int] = None
    offset: Optional[int] = None

    class Config:    
        from_attributes = True    



class LoginRequest(BaseModel):
    email: EmailStr
    password: str