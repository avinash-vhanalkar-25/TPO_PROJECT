from sqlalchemy import create_engine, text

engine = create_engine("postgresql+psycopg2://postgres:postgres@localhost:54320/DevData")

with engine.connect() as conn:
    pass # Signup table queries removed
