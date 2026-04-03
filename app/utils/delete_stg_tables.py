from sqlalchemy import text
from app.db.session import SessionLocal

TABLE_SUFFIX = "_stg"
SCHEMA_NAME = "public"
DRY_RUN = True  # Set to False to actually delete


def get_stg_tables(db):
    query = text("""
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = :schema
        AND tablename LIKE :pattern
    """)

    result = db.execute(query, {
        "schema": SCHEMA_NAME,
        "pattern": f"%{TABLE_SUFFIX}"
    })

    return [row[0] for row in result.fetchall()]


def delete_tables(db, tables):
    for table in tables:
        drop_query = text(f'DROP TABLE "{SCHEMA_NAME}"."{table}" CASCADE;')
        print(f"Deleting table: {table}")
        db.execute(drop_query)


def run():
    db = SessionLocal()
    try:
        tables = get_stg_tables(db)

        if not tables:
            print("No _stg tables found")
            return

        print("\nTables found:")
        for t in tables:
            print(f" - {t}")

        if DRY_RUN:
            print("\nDRY RUN enabled. No tables will be deleted.")
            return

        confirm = input("\nType 'YES' to confirm deletion: ")
        if confirm == "YES":
            delete_tables(db, tables)
            db.commit()
            print("Tables deleted successfully")
        else:
            print("Operation cancelled")

    except Exception as e:
        db.rollback()
        print(f"Error: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    run()