from typing import Optional
from sqlalchemy import text, select, func
from db import session
from schemas.api_schemas import QueryOutput
from db.db_config import GET_FUNCS
import json
import pandas as pd

class DBService:
    def get_data(self,db: session, model: str, req_data: Optional[QueryOutput]):        

       # config = GET_FUNCS.get_model_schema()
        
        config=GET_FUNCS.get(model)
        
        if not config:
            raise ValueError(f"Model '{model}' not found")

        func_name = config["fun_name"]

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

        column = list(sort_col.keys())[0]
        direction = sort_col[column]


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
                "filters": json.dumps(filters),
                "sort_column": column,
                "sort_direction": direction,
                "limit": limit,
                "offset": offset
            }
        )
        return result.mappings().all()
    
    def get_model_schema(self,model_name):
        FILE_PATH = r"D:\\SP Job Jack\\192\\TPO\\BackendPy\\app\\data\\schema\\tables_schema.xlsx"
        df = pd.read_excel(FILE_PATH)

        row = df[df["model_name"] == model_name]

        if row.empty:
            return None

        result = row.iloc[0].to_dict()

        if isinstance(result["function_name"], str):
            result["function_name"] = result["function_name"].strip()

        for col in ["filters", "sort_col"]:
            val = result.get(col)

            if pd.isna(val) or val == "" or val == "{}":
                result[col] = None
            else:
                result[col] =json.loads(val)

        result = {k: (None if pd.isna(v) else v) for k, v in result.items()}

        return result
    
# schema=get_model_schema("assessments")
# print(schema)