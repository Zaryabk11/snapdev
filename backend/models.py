from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class Category(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    name: str
    user_id: str


class Expense(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    user_id: str
    amount: float
    category: str
    description: Optional[str] = None
    date: datetime = Field(default_factory=datetime.utcnow)