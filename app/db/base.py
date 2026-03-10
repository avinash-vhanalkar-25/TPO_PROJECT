from sqlalchemy import create_engine

engine = create_engine("postgresql+psycopg2://postgres:postgres123@localhost:5555/newdata")