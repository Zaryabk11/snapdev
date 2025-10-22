import uvicorn
from fastapi import APIRouter, FastAPI
from dotenv import load_dotenv
import os
from db import get_database
from routes import router as api_router

load_dotenv()

app = FastAPI()
router = APIRouter(prefix="/api/v1")

@app.on_event("startup")
async def startup_db_client():
    app.mongodb_client = get_database()
    

@app.on_event("shutdown")
async def shutdown_db_client():
    app.mongodb_client.client.close()

@app.get("/")
def read_root():
    return {"message": "Server Running"}


@router.get("/healthz")
def health_check():
    return {"status": "ok"}


app.include_router(router)
app.include_router(api_router, prefix="/api/v1")

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)