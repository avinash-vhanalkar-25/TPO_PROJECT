from fastapi import FastAPI 
from app.api.v1.endpoints.crud_apis import router as crud_router

app = FastAPI()

app.include_router(crud_router, prefix="/api/v1")