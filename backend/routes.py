from fastapi import APIRouter, Body, Request, Response, HTTPException, status
from typing import List
from models import Expense, Category

router = APIRouter()

@router.post("/categories", response_description="Create a new category", status_code=status.HTTP_201_CREATED, response_model=Category)
async def create_category(request: Request, category: Category = Body(...)):
    new_category = await request.app.mongodb_client["categories"].insert_one(category.dict())
    created_category = await request.app.mongodb_client["categories"].find_one({"_id": new_category.inserted_id})
    return created_category

@router.get("/categories", response_description="List all categories", response_model=List[Category])
async def list_categories(request: Request):
    categories = await request.app.mongodb_client["categories"].find().to_list(1000)
    return categories

@router.post("/expenses", response_description="Create a new expense", status_code=status.HTTP_201_CREATED, response_model=Expense)
async def create_expense(request: Request, expense: Expense = Body(...)):
    new_expense = await request.app.mongodb_client["expenses"].insert_one(expense.dict())
    created_expense = await request.app.mongodb_client["expenses"].find_one({"_id": new_expense.inserted_id})
    return created_expense

@router.get("/expenses", response_description="List all expenses", response_model=List[Expense])
async def list_expenses(request: Request):
    expenses = await request.app.mongodb_client["expenses"].find().to_list(1000)
    return expenses