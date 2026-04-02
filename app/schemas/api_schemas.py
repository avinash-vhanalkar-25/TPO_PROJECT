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