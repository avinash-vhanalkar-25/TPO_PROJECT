from sqlalchemy import text
from app.db.session import SessionLocal


class StgTableCleaner:
    def __init__(self, schema="public", suffix="_stg", dry_run=True):
        self.schema = schema
        self.suffix = suffix
        self.dry_run = dry_run
        self.db = SessionLocal()

    def get_stg_tables(self):
        query = text("""
            SELECT tablename
            FROM pg_tables
            WHERE schemaname = :schema
            AND tablename LIKE :pattern
        """)

        result = self.db.execute(query, {
            "schema": self.schema,
            "pattern": f"%{self.suffix}"
        })

        return [row[0] for row in result.fetchall()]

    def delete_tables(self, tables):
        for table in tables:
            drop_query = text(f'DROP TABLE "{self.schema}"."{table}" CASCADE;')
            print(f"Deleting table: {table}")
            self.db.execute(drop_query)

    def run(self):
        try:
            tables = self.get_stg_tables()

            if not tables:
                print("No _stg tables found")
                return

            print("\nTables found:")
            for t in tables:
                print(f" - {t}")

            if self.dry_run:
                print("\nDRY RUN enabled. No tables will be deleted.")
                return

            confirm = input("\nType 'YES' to confirm deletion: ")
            if confirm == "YES":
                self.delete_tables(tables)
                self.db.commit()
                print("Tables deleted successfully")
            else:
                print("Operation cancelled")

        except Exception as e:
            self.db.rollback()
            print(f"Error: {e}")
        finally:
            self.db.close()


if __name__ == "__main__":
    cleaner = StgTableCleaner(
        schema="public",
        suffix="_stg",
        dry_run=True  # change to False when ready
    )
    cleaner.run()