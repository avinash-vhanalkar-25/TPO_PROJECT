from sqlalchemy import create_engine

engine = create_engine("postgresql+psycopg2://postgres:password@localhost:54320/tpoproject")