import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.getenv("MONGODB_CONNECTION_STRING")

client = AsyncIOMotorClient(MONGO_URL)
db = client.get_database("expense_tracker")

def get_database():
    return db