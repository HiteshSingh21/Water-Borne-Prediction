import pandas as pd
import numpy as np
import requests
import sqlite3
import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from datetime import datetime, timedelta
from contextlib import contextmanager

# --- 1. SETUP: CONSTANTS AND DATABASE ---

DATABASE_FILE = "outbreak_history.db"
HISTORICAL_CSV = "Final_data.csv" # Matches your uploaded file
PREDICTION_API_URL = "http://127.0.0.1:8000/predict" # The URL for main.py

app = FastAPI(title="Disease Outbreak Processing & Database Service")

# FIXED: The input model now requires the 'cases' for the new report
class UserRequest(BaseModel):
    disease_name: str
    latitude: float
    longitude: float
    cases: int  # The number of cases in this new report
    date: str   # The date of this report (YYYY-MM-DD)

@contextmanager
def get_db_conn():
    conn = sqlite3.connect(DATABASE_FILE)
    try:
        yield conn
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

def seed_database_from_csv():
    """Checks and populates the database from the historical CSV."""
    print("Checking database...")
    with get_db_conn() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS outbreak_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            disease TEXT NOT NULL,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL,
            cases INTEGER NOT NULL,
            date TEXT NOT NULL
        )
        """)
        cursor.execute("SELECT COUNT(id) FROM outbreak_data")
        if cursor.fetchone()[0] > 0:
            print("Database already contains data. Skipping seeding.")
            return

        print("Database is empty. Seeding from CSV...")
        try:
            df = pd.read_csv(HISTORICAL_CSV)
            df['date'] = pd.to_datetime(
                df[['year', 'mon', 'day']].rename(columns={'year': 'year', 'mon': 'month', 'day': 'day'}),
                errors='coerce'
            )
            df['Cases'] = pd.to_numeric(df['Cases'], errors='coerce').fillna(0).astype(int)
            df.dropna(subset=['date', 'Latitude', 'Longitude', 'Disease'], inplace=True)
            
            df_to_load = df[['Disease', 'Latitude', 'Longitude', 'Cases', 'date']].copy()
            df_to_load.rename(columns={
                'Disease': 'disease', 'Latitude': 'latitude',
                'Longitude': 'longitude', 'Cases': 'cases'
            }, inplace=True)
            df_to_load['date'] = df_to_load['date'].dt.strftime('%Y-%m-%d')
            
            df_to_load.to_sql('outbreak_data', conn, if_exists='append', index=False)
            print(f"Successfully seeded database with {len(df_to_load)} records.")
            conn.commit()
        except Exception as e:
            print(f"Error seeding database: {e}")
            conn.rollback()

# --- 2. API ENDPOINTS ---

@app.on_event("startup")
def on_startup():
    """Initializes and seeds the database when the app starts."""
    seed_database_from_csv()

@app.post("/add_case_and_predict")
def add_case_and_predict(request: UserRequest):
    """
    Receives new case data, saves it to the database,
    THEN calls the prediction API to get a risk assessment.
    """
    print(f"Received request for {request.cases} cases of {request.disease_name} on {request.date}")
    
    # --- Step 1: Save the new case to the database ---
    try:
        with get_db_conn() as conn:
            cursor = conn.cursor()
            cursor.execute(
                """
                INSERT INTO outbreak_data (disease, latitude, longitude, cases, date)
                VALUES (?, ?, ?, ?, ?)
                """,
                (request.disease_name, request.latitude, request.longitude, request.cases, request.date)
            )
            conn.commit()
            print(f"Successfully saved new case (ID: {cursor.lastrowid}) to database.")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {e}")

    # --- Step 2: Prepare the payload for the prediction API ---
    # FIXED: The payload is now minimal and correct.
    # It only contains the features the model was trained on.
    prediction_payload = {
        "disease_name": request.disease_name,
        "latitude": request.latitude,
        "longitude": request.longitude
    }
    
    # --- Step 3: Call the prediction API (main.py) ---
    try:
        response = requests.post(PREDICTION_API_URL, json=prediction_payload)
        response.raise_for_status()
        
        # Return the JSON response from the prediction API
        return response.json()

    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=503, detail=f"Could not connect to the prediction service (main.py): {e}")

@app.get("/")
def read_root():
    return {"status": "Processing and Database Service is running"}