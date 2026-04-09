from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.api_schemas import QueryOutput
from app.services.crud_service import DBService


router = APIRouter()

@router.get("/profile")
def get_profile(student_id: int = Query(..., gt=0), db: Session = Depends(get_db)):
    try:
        query = text("SELECT * FROM crud_get_student_profile(:student_id)")
        result = db.execute(query, {"student_id": student_id})

        student = result.mappings().first()

        if not student:
            raise HTTPException(status_code=404, detail="Student not found")

        student = dict(student)
        total_fees = student.get("total_fee")
        pending_amount = student.get("applicable_fee")

        return {
            "status": True,
            "data": {
                "student_details": {
                    "name": student.get("student_name"),
                    "email": student.get("email"),
                    "phone": student.get("phone_num"),
                    "address": student.get("address"),
                },
                "course_details": {
                    "course_name": student.get("course_name"),
                    "duration": student.get("duration_months"),
                    "batch": student.get("batch_code"),
                    "trainers": student.get("trainers"),
                },
                "placement_details": {
                    "company_name": student.get("company_name"),
                    "role": student.get("tech_stack"),
                    "package": student.get("package"),
                    "placement_status": student.get("placement_status"),
                },
                "payment_details": {
                    "total_fees": total_fees,
                    "paid_amount": student.get("applicable_fee"),
                    "pending_amount": 0 if student.get("payment_status") == "PAID" else pending_amount,
                    "payment_status": student.get("payment_status"),
                },
            },
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/get/{model}")
def get_tables(model: str, req: Optional[QueryOutput] = None, db: Session = Depends(get_db)):
    try:
        data = DBService().get_data(db, model, req)
        if not data:
            raise HTTPException(status_code=404, detail="Student not found")
        return {"status": True, "data": data}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/delete/{model}/{pk}")
def delete_data(model: str, pk: int, db: Session = Depends(get_db)):
    try:
        service = DBService()
        return service.delete_data(db, model, pk)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    

@router.put("/upsert/{model}")
def upsert_table(model: str, payload: list[dict] | dict, db: Session = Depends(get_db)):
    try:
        return DBService().upsert_data(db, model, payload)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))