from typing import Optional
from sqlalchemy import text, select, func,inspect
from app.db import session
from app.schemas.api_schemas import QueryOutput
import json
import pandas as pd
from sqlalchemy.orm import Session
from fastapi import HTTPException

class DBService:
    def get_data(self,db: session, model: str, req_data: Optional[QueryOutput]):        

        config = self.get_model_schema(model,"getmodels")
        
        
        if not config:
            raise ValueError(f"Model '{model}' not found")

        func_name = config["function_name"]

        if req_data is None:
            filters = config["filters"]
            sort_col = config["sort_col"]
            limit = config["limit"]
            offset = config["offset"]
            
        else:
            filters = req_data.filters if req_data.filters is not None else config["filters"]
            sort_col = req_data.sort_col if req_data.sort_col is not None else config["sort_col"]
            limit = req_data.limit if req_data.limit is not None else config["limit"]
            offset = req_data.offset if req_data.offset is not None else config["offset"]

        sort_col=json.loads(sort_col)
        column = list(sort_col.keys())[0]
        
        direction = sort_col[column] # {"name"}


        query = text(f"""SELECT * FROM {func_name}(
                :filters,
                :sort_column,
                :sort_direction,
                :limit,
                :offset
                )
            """)

        result = db.execute(
            query,
            {
                "filters": json.dumps(json.loads(filters)),
                "sort_column": column,
                "sort_direction": direction,
                "limit": limit,
                "offset": offset
            }
        )
        return result.mappings().all()
    
    def get_model_schema(self,model_name, sheet_name):
        FILE_PATH = r"app\\data\\schema\\tables_schema.xlsx"
        
        df = pd.read_excel(FILE_PATH, sheet_name=sheet_name)

        row = df[df["model_name"] == model_name]

        if row.empty:
            return {}

        result = row.iloc[0].to_dict()

        if isinstance(result["function_name"], str):
            result["function_name"] = result["function_name"].strip()

        return result

    def delete_data(self, db: Session, model: str, pk: int):

        config = self.get_model_schema(model, "deletemodels")

        if not config:
            return {
                "status": False,
                "message": f"Model '{model}' not found in Excel"
            }

        pk_column = config.get("primary_key")
        table_name = config.get("model_name")

        if not pk_column:
            return {
                "status": False,
                "message": "Primary key not defined"
            }

        query = text(f"""
            DELETE FROM {table_name}
            WHERE {pk_column} = :pk
            RETURNING *
        """)

        try:
            result = db.execute(query, {"pk": pk})
            db.commit()
        except Exception as e:
            db.rollback()
            return {
                "status": False,
                "message": str(e)
            }

        deleted_record = result.mappings().first()

        if deleted_record:
            return {
                "status": True,
                "message": "Record deleted successfully",
                "deleted_data": dict(deleted_record)
            }

        return {
            "status": False,
            "message": "Record not found",
            "deleted_data": None
        }

    def upsert_data(self, db, model: str, payload):
        records = self._normalize_payload(payload)
        config = self.get_model_schema(model, "upsertmodels")
        main_table = self._resolve_table_name(model, config)

        inspector = inspect(db.bind)
        if main_table not in inspector.get_table_names():
            raise HTTPException(status_code=400, detail=f"Table '{main_table}' does not exist")

        try:
            db.execute(
                text("SELECT public.dynamic_upsert(CAST(:main_table AS TEXT), CAST(:data AS JSONB))"),
                {
                    "main_table": main_table,
                    "data": json.dumps(records)
                }
            )

            db.commit()

            return {
                "status": True,
                "message": f"Upsert on '{model}' completed successfully"
            }

        except HTTPException:
            db.rollback()
            raise

        except Exception as exc:
            db.rollback()
            raise HTTPException(status_code=500, detail=str(exc))

    def _normalize_payload(self, payload):
        if isinstance(payload, list):
            if not payload:
                raise HTTPException(status_code=400, detail="Payload list is empty")
            return payload

        if isinstance(payload, dict) and "data" in payload:
            records = payload["data"]

            if isinstance(records, dict):
                records = [records]

            if not isinstance(records, list) or not records:
                raise HTTPException(status_code=400, detail="'data' must be non-empty")

            return records

        raise HTTPException(status_code=400, detail="Invalid payload format")

    def _resolve_table_name(self, model: str, config: dict):
        table_name = (
            config.get("table_name")
            or config.get("model_name")
            or model
        )

        if not table_name.endswith("s"):
            table_name += "s"

        return table_name
