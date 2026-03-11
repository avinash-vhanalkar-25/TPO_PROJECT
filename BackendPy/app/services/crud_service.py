from typing import Optional
from sqlalchemy import text, select, func
from db import session
from app.schemas.api_schemas import QueryOutput
from db.db_config import GET_FUNCS
import json

class DBService:
    def get_data(db: session, model: str, req_data: Optional[QueryOutput]):        

        config = GET_FUNCS.get(model)
        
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
