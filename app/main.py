from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from db.session import get_db
from services.crud_service import DBService

app = FastAPI()

@app.delete("/delete/{model}/{primary_key_id}")
def delete_tables(model: str, primary_key_id: int, db: Session = Depends(get_db)):
    try:
        data = DBService.delete_data(db, model, primary_key_id)

        if not data:
            raise HTTPException(status_code=404, detail="Record not found")

        return {
            "status": True,
            "message": "Record deleted successfully",
            "deleted_id": primary_key_id,
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(status_code=404, detail="Model not found")