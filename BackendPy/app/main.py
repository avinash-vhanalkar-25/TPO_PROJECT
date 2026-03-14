from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Optional
from db.session import get_db
from schemas.api_schemas import QueryOutput
from services.crud_service import DBService

app = FastAPI()

@app.post("/get/{model}")
def get_tables(model: str, req: Optional[QueryOutput] = None, db: Session = Depends(get_db)):

    try:
      # data = DBService.get_data(db, model, req)
        obj=DBService()
        data=obj.get_data(db, model, req)
    
    

    except Exception as e:
        print(e)
        raise HTTPException(status_code=404, detail="Model Not Found")

    return {
        "status": True,
        "data": data
    }
