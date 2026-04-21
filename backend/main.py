from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sys
import os
import logging
import asyncio
import joblib
import pandas as pd

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from extractors.network import extract_network_features
from extractors.lexical import extract_lexical_features
from extractors.visual import extract_visual_features
from models.explainability import generate_shap_explanation
from train_models import run_pipeline

app = FastAPI(title="PhishGuard Enterprise ML API")

# Load trained models
MODEL_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")
xgb_model_path = os.path.join(MODEL_DIR, "xgb_model.joblib")
rf_model_path = os.path.join(MODEL_DIR, "rf_model.joblib")

xgb_model = None
rf_model = None
try:
    if os.path.exists(xgb_model_path):
        xgb_model = joblib.load(xgb_model_path)
    if os.path.exists(rf_model_path):
        rf_model = joblib.load(rf_model_path)
except Exception as e:
    logging.error(f"Failed to load ML models: {e}")

# Allow Next.js frontend to communicate
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class URLRequest(BaseModel):
    url: str

class RetrainRequest(BaseModel):
    samples: int = 100

@app.post("/api/scan")
async def scan_url(req: URLRequest):
    url = req.url
    if not url.startswith('http'):
        url = 'https://' + url
        
    try:
        # Run Extractors
        lexical = extract_lexical_features(url)
        network = extract_network_features(url)
        visual = await extract_visual_features(url)
        
        # Calculate final Radar Safety Profile
        total_score = lexical["score"] + network["score"] + visual["score"]
        if total_score < 40:
            status = "DANGEROUS"
        elif total_score <= 60:
            status = "SUSPICIOUS"
        else:
            status = "SAFE"
        
        # Generate Explanations
        shap_details = generate_shap_explanation(lexical, network, visual)
        
        # Invert score to 'risk score' (100 = bad) for UI display format
        risk_score = 100 - total_score
        
        return {
            "url": url,
            "riskScore": risk_score,
            "status": status,
            "networkPoints": network["score"],
            "visualPoints": visual["score"],
            "lexicalPoints": lexical["score"],
            "details": shap_details
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/scan/ml")
async def scan_url_ml(req: URLRequest):
    url = req.url
    if not url.startswith('http'):
        url = 'https://' + url
        
    try:
        if xgb_model is None:
            raise HTTPException(status_code=503, detail="ML Models not found. Please trigger retraining.")
            
        # Run Extractors
        lexical = extract_lexical_features(url)
        network = extract_network_features(url)
        visual = await extract_visual_features(url)
        
        # Combine features for XGBoost model inference
        features_dict = {**lexical["features"], **network["features"]}
        features_df = pd.DataFrame([features_dict])
        
        # ML Inference (Probability of being Phishing - Class 1)
        phish_prob = xgb_model.predict_proba(features_df)[0][1]
        
        # Convert 0.0 - 1.0 probability to 0-100 Risk Score for UI
        risk_score = int(phish_prob * 100)
        
        if risk_score >= 61:
            status = "DANGEROUS"
        elif risk_score >= 40:
            status = "SUSPICIOUS"
        else:
            status = "SAFE"
            
        # Generate Explanations
        shap_details = generate_shap_explanation(lexical, network, visual)
        shap_details.insert(0, f"XGBoost Confidence: {phish_prob:.2%}")
        
        return {
            "url": url,
            "riskScore": risk_score,
            "status": status,
            "networkPoints": network["score"], # Kept for UI backwards compatibility
            "visualPoints": visual["score"],
            "lexicalPoints": lexical["score"],
            "details": shap_details
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/retrain")
async def trigger_retrain(req: RetrainRequest, background_tasks: BackgroundTasks):
    try:
        background_tasks.add_task(run_pipeline, req.samples)
        return {"status": "success", "message": f"ML Model retraining initiated in the background with {req.samples} samples per class."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "ML Engine Operational"}
