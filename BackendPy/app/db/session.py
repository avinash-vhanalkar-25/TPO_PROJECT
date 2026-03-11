from sqlalchemy.orm import declarative_base, sessionmaker
from db.base import engine

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)
Base = declarative_base()

