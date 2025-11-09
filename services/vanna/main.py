from fastapi import FastAPI
import psycopg2

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Vanna AI running"}

@app.post("/query")
def query(data: dict):
    question = data.get("question")
    # TODO: use Groq API to generate SQL and run it
    return {"sql": "SELECT * FROM invoices LIMIT 5", "data": []}
