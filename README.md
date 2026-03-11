TODO: 


A.

1. Move API Get Model into api/v1/endpoints (url : http://127.0.0.1/api/v1/<endpoint>)
2. main.py file only consist of routers not any api 


B. 
1. Refere ticket 187
2. Create one folder api parent to api,core named as 'data'
3. Copy Excel file from Given Ticket to data/schema/tables_schema.xlsx
4. service/crud_service.py in Class DBService add new function 'get_model_details(model_name)' and return respective model details like function_name, filters etc in dic format.
5. Remove db_config and use new method get_model_details and excel file
6. use pandas to read csv file and do operation



C. 
1. Refere ticket 187
2. For each model add function name and primary key
3. Columsn: model_name, function_name, primary_key
4. In same excel add new sheet upsertmodels and respective table as per mentioned above


D.

1. Update upsert logic function in services/db_service.py class DBService.
2. For more refere ticket 180
3. api must be inside api/v1/endpoints/crud_apis.py


E: 
1. Refere ticket 187
2. For each model add function name and primary key
3. Columsn: model_name, function_name, primary_key
4. In same excel add new sheet deletemodels and respective table as per mentioned above


F
1. Update Delete API logic function in services/db_service.py class DBService.
2. For more refere ticket 181
3. api must be inside api/v1/endpoints/crud_apis.py





