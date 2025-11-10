import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import numpy as np

# 1. Initialize the FastAPI app
app = FastAPI(title="Water-Borne Disease Outbreak Prediction API")

# 2. Define the input data model
# This is correct: it only asks for the features the model was trained on.
class PredictionRequest(BaseModel):
    disease_name: str
    latitude: float
    longitude: float

# 3. Load the saved model, scaler, and feature list
try:
    # --- FIXED: Loading the correct model ---
    model = joblib.load('xgboost_model.joblib') 
    scaler = joblib.load('scaler.joblib')
except FileNotFoundError:
    raise RuntimeError("Model or scaler files not found. Make sure 'xgboost_model.joblib' and 'scaler.joblib' are in the same directory.")

# ---
# FIXED: This list MUST match your notebook's final output
# ---
feature_columns = [
    'Disease_Acute Diarrhoeal Disease', 'Disease_Acute Encephalitis Syndrome',
    'Disease_Acute Gastroenteritis', 'Disease_Chikungunya', 'Disease_Cholera',
    'Disease_Dengue', 'Disease_Dengue And Chikungunya', 'Disease_Dengue And Malaria',
    'Disease_Malaria', 'Disease_Suspected Chikungunya', 'Disease_Suspected Cholera',
    'Disease_Suspected Dengue', 'Latitude', 'Longitude'
]

# FIXED: This list must also match
numerical_features = ['Latitude', 'Longitude']

# 4. Define the prediction endpoint
@app.post("/predict")
def predict_outbreak(request: PredictionRequest):
    """
    Accepts disease and location data, and predicts the risk of an outbreak.
    """
    input_data = {col: 0 for col in feature_columns}

    # --- Data Preparation ---
    disease_col_name = f"Disease_{request.disease_name}"
    
    if disease_col_name not in feature_columns:
        raise HTTPException(
            status_code=400, 
            detail=f"Disease '{request.disease_name}' is not a valid or trained disease name. Model cannot predict."
        )
    
    input_data[disease_col_name] = 1
    input_data['Latitude'] = request.latitude
    input_data['Longitude'] = request.longitude
    
    try:
        input_df = pd.DataFrame([input_data], columns=feature_columns)
        input_df[numerical_features] = scaler.transform(input_df[numerical_features])

        # --- Prediction ---
        prediction = model.predict(input_df)
        probability = model.predict_proba(input_df)
        outbreak_probability = float(probability[0, 1])

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error during data processing or prediction: {e}")

    # --- Generate Alert ---
    is_outbreak = int(prediction[0])
    
    if is_outbreak == 1:
        alert_message = f"🚨 ALERT: High risk of outbreak detected! (Probability: {outbreak_probability:.2%})"
        prediction_label = "Outbreak"
    else:
        alert_message = f"✅ Low risk of outbreak. (Probability: {outbreak_probability:.2%})"
        prediction_label = "No Outbreak"

    return {
        "prediction": prediction_label,
        "is_outbreak": is_outbreak,
        "probability_of_outbreak": outbreak_probability,
        "alert_message": alert_message
    }

@app.get("/")
def read_root():
    return {"status": "API is running", "docs": "/docs"}