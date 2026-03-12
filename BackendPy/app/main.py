from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional
from db.session import get_db
from app.schemas.api_schemas import QueryOutput
from services.crud_service import DBService

from api.v1.endpoints.tables import router as tables_router
app = FastAPI()

app.include_router(tables_router, prefix="/api/v1")

@app.post("/get/{model}")
def get_tables(model: str, req: Optional[QueryOutput] = None, db: Session = Depends(get_db)):

    try:
        data = DBService.get_data(db, model, req)

    except Exception as e:
        print(e)
        raise HTTPException(status_code=404, detail="Model Not Found")

    return {
        "status": True,
        "data": data
    }
