from typing import Optional
from sqlalchemy import text, select, func
from app.db import session
from app.schemas.api_schemas import QueryOutput
import json
import pandas as pd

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
    
# schema=get_model_schema("assessments")
# print(schema)
