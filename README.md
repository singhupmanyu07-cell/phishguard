# PhishGuard: Enterprise URL Intelligence Platform 🛡️🌐

PhishGuard is a high-performance, machine-learning-driven URL classification and safety platform designed to intercept zero-day phishing hazards using multi-modal AI heuristics. It combines lexical analysis, network telemetry, and visual layout classification into a unified, responsive interface.

---

## 🌟 Key Features & Architecture

- **Multi-Modal Detection Engine**:
  - **Lexical Model (XGBoost)**: Analyzes URL structural features such as character entropy, path depth, subdomains count, and keyword triggers.
  - **Network Model (Random Forest)**: Evaluates live WHOIS telemetry, domain age, and the existence of DNS MX records.
  - **Visual Model (TensorFlow CNN)**: Analyzes screenshots of target pages via a `64x64x3` Convolutional Neural Network to flag layout spoofing patterns.
- **Explainable AI (XAI)**: Displays real-time `SHAP` attribution matrices on the frontend, showing users the exact features triggering a flag (e.g., high subdomain entropy or missing MX records).
- **Asynchronous Crawl Engine**: Uses the Playwright Async API to render, scrape, and capture active domains dynamically in a headless browser environment.
- **Global Safety Hook**: Accented color schemes (Safe/Emerald, Suspicious/Amber, Danger/Rose) reflect threat levels across the user interface.

---

## 🛠️ Technology Stack

- **Frontend**: React.js (v19) powered by Vite
- **Styling**: Tailwind CSS for responsive glassmorphism layout
- **ML Backend**: FastAPI (Python) for asynchronous high-concurrency request handling
- **Inference Engines**: XGBoost, Scikit-learn (Random Forest), and TensorFlow/Keras (Visual CNN)
- **Database / History Server**: Node.js & Express serving a JSON local database persistence layer (`db.json`)
- **Web Scraping / Capture**: Playwright (Python Async API)

---

## 🚀 Running Locally

### 1. Set Up the Backend
1. Navigate to the `backend/` folder:
   ```bash
   cd backend
   ```
2. Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate   # On Windows
   source venv/bin/activate  # On macOS/Linux
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI backend:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

### 2. Set Up the History Server
1. Start the Node.js database persistence server:
   ```bash
   npm install
   node server.js
   ```

### 3. Set Up the Frontend
1. Navigate to the `frontend/` folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies and start the development server:
   ```bash
   npm install
   npm run dev
   ```
