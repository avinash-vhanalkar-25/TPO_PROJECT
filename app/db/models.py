from sqlalchemy import Column, Integer, String, Boolean, TIMESTAMP
from app.db.base import Base

class User(Base):
    __tablename__ = "users"

    users_id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    is_active = Column(Boolean)
    last_login = Column(TIMESTAMP)
    created_at = Column(TIMESTAMP)
    updated_at = Column(TIMESTAMP)