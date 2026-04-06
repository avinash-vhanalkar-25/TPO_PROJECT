from sqlalchemy import create_engine, text

engine = create_engine("postgresql+psycopg2://postgres:postgres@localhost:54320/DevData")

with engine.connect() as conn:
    print("Education:", conn.execute(text("SELECT * FROM education LIMIT 1")).mappings().all())
    print("Enrollment Category:", conn.execute(text("SELECT * FROM enrollment_category LIMIT 1")).mappings().all())
    print("Users:", conn.execute(text("SELECT * FROM users LIMIT 1")).mappings().all())
