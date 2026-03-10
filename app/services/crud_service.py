from sqlalchemy.orm import Session
from sqlalchemy import text
from fastapi import HTTPException

class DBService:

    def delete_data(db: Session, model: str, id: int):

        model_name = f"crud_delete_{model}"
        print(model_name)

        try:
            query = text(f"SELECT {model_name}(:id)")
            result = db.execute(query, {"id": id}).fetchall()
            print(result)

            if not result:
                raise HTTPException(status_code=404, detail="Record not found")

            return result
        
        except Exception as e:
            print(e)
            raise HTTPException(status_code=404, detail="Function does not exist")