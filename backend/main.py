from fastapi import FastAPI
from pydantic import BaseModel
import joblib

# Initialize FastAPI
app = FastAPI()

# Load the trained model
model = joblib.load("expense_model.pkl")  

# Define the request model
class Expense(BaseModel):
    description: str

# Define the API route for categorizing expenses
@app.post("/categorize")
def categorize_expense(expense: Expense):
    prediction = model.predict([expense.description])[0]
    return {"description": expense.description, "category": prediction}

