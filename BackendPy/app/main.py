from fastapi import FastAPI, 
from api.v1.endpoints.tables import router as tables_router

app = FastAPI()

app.include_router(tables_router, prefix="/api/v1")

