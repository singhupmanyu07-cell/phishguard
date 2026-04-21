# PhishGuard Enterprise Architecture Blueprint
This document serves as a complete export of the PhishGuard Frontend & Backend integration configuration. You can provide this to your Agent Manager configurations so that any other Agent can immediately understand the full state of the project.

## 1. Project Topology
The project operates with three synchronized local services:
- **`scratch/phishguard/` (React Frontend)**: Runs on `http://localhost:5173`. Handles the UI, Dashboard layouts, and triggering URL Scans. Developed largely using Tailwind CSS and `recharts`.
- **`scratch/phishguard/server/` (Express History DB):** Runs on `http://localhost:3001`. A lightweight Node.js/Express abstraction that maintains the `db.json` scan history table asynchronously to prevent slowing down the React UI.
- **`scratch/backend/` (FastAPI ML Engine):** Runs on `http://localhost:8000`. The core Python Machine Learning engine housing `train_models.py` (Random Forest, XGBoost, CNN) and feature extraction modules.

## 2. API Contracts & Flow

### Analyzing a URL
1. Frontend (`Scanner.jsx`) calls `POST http://localhost:8000/api/scan` with `{ "url": "example.com" }`.
2. FastAPI runs `extract_lexical`, `extract_network`, `extract_visual`.
3. FastAPI responds with a structured Risk Score (0-100) and SHAP explainability matrices.
4. Frontend `Scanner.jsx` parses the result to the radar chart and immediately chains a call to `POST http://localhost:3001/api/save-scan` with the verdict.
5. Express appends the scan to `db.json`.
6. Frontend triggers a Javascript `new Event('scan-updated')` hook, which propagates to `ScanHistory.jsx` and `Dashboard.jsx`, refetching `GET http://localhost:3001/api/scans` to update the KPI counters and feed list in real-time.

### Retraining the AI Pipeline
1. Frontend (`ModelInfo.jsx`) calls `POST http://localhost:8000/api/retrain` with `{ "samples": 150 }`.
2. FastAPI triggers a `BackgroundTask` to run `train_models.py` asynchronously.
3. The background thread hits OpenPhish and Tranco, balances the data, extracts features, retrains the Random Forest and XGBoost ML algorithms using `scikit-learn`, and overwrites `rf_model.joblib` and `xgb_model.joblib` in the `models/` directory for zero-downtime updates.

## 3. Implemented Capabilities
The following UI flows were constructed and successfully wired to the backend:
- `Scanner.jsx`: ML-driven URL input and verdict rendering.
- `Dashboard.jsx`: Live parsing of Organization-wide KPIs (Threats Blocked, Active Scans).
- `ScanHistory.jsx`: Persistent tabular viewing of past scans retrieved from `db.json`.
- `ModelInfo.jsx`: Educational readout of datasets + the manual ML retrain trigger.
- `BatchAnalysis.jsx`: (Frontend structure initialized).
- `AlertsReports.jsx`: (Frontend structure initialized).

*Generated from Cortex Session: 0fbafdd9-886d-4cf8-b084-f0f83c0fd31b*
