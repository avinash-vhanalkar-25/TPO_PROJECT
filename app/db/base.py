from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
Base=declarative_base()

database_url = "postgresql://postgres:postgres@localhost:54321/new_db"

engine = create_engine(database_url,echo=True)