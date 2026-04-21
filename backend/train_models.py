import os
import sys
import requests
import tarfile
import json
import logging
import pandas as pd
import numpy as np
import joblib
from urllib.request import urlopen
from zipfile import ZipFile
from io import BytesIO
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import f1_score, confusion_matrix

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from extractors.lexical import extract_lexical_features
from extractors.network import extract_network_features
from models.cnn_model import build_visual_cnn

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

def fetch_phishing_urls(num_samples: int = 1000):
    logging.info(f"Fetching {num_samples} phishing URLs from OpenPhish...")
    url = "https://openphish.com/feed.txt"
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        urls = response.text.strip().split('\n')
        urls = [u for u in urls if u][:num_samples]
        return pd.DataFrame({'url': urls, 'label': 1})
    except Exception as e:
        logging.error(f"Failed to fetch OpenPhish list: {e}")
        return pd.DataFrame(columns=['url', 'label'])

def fetch_benign_urls(num_samples: int = 1000):
    logging.info(f"Fetching {num_samples} benign URLs from Tranco with randomized paths...")
    url = "https://tranco-list.eu/top-1m.csv.zip"
    try:
        response = urlopen(url)
        zipfile = ZipFile(BytesIO(response.read()))
        csv_filename = zipfile.namelist()[0]
        
        with zipfile.open(csv_filename) as f:
            # Read a large chunk to sample from, instead of just the top N
            df = pd.read_csv(f, names=['rank', 'domain'], nrows=num_samples * 50) 
        
        # Randomly sample to avoid "Top 100" network bias
        df = df.sample(n=num_samples, random_state=42)
        
        import random
        common_paths = [
            "/login", "/wp-admin", "/secure/index.php", "/dashboard/settings",
            "/user/profile", "/api/v1/auth", "/checkout/cart", "/search?q=test",
            "/blog/2023/10/update", "/contact-us", "/about/team", "/download/latest"
        ]
        
        urls = []
        for d in df['domain'].tolist():
            base_url = "https://" + d
            # 50% chance to append a random deep path to fix Lexical bias
            if random.random() > 0.5:
                base_url += random.choice(common_paths)
            urls.append(base_url)
            
        return pd.DataFrame({'url': urls, 'label': 0})
    except Exception as e:
        logging.error(f"Failed to fetch Tranco list: {e}")
        return pd.DataFrame(columns=['url', 'label'])

def balance_dataset(phish_df: pd.DataFrame, benign_df: pd.DataFrame):
    min_len = min(len(phish_df), len(benign_df))
    logging.info(f"Balancing dataset to {min_len} samples per class.")
    balanced_df = pd.concat([phish_df.head(min_len), benign_df.head(min_len)], ignore_index=True)
    return balanced_df.sample(frac=1).reset_index(drop=True)

def build_features(df: pd.DataFrame):
    logging.info("Building features (Lexical & Network) for all URLs...")
    feature_list = []
    labels = []
    
    for idx, row in df.iterrows():
        url = row['url']
        label = row['label']
        try:
            lexical = extract_lexical_features(url)['features']
            network = extract_network_features(url)['features']
            
            combined_features = {**lexical, **network}
            feature_list.append(combined_features)
            labels.append(label)
            
            if (idx + 1) % 100 == 0:
                logging.info(f"Processed {idx + 1} URLs...")
                
        except Exception as e:
             logging.warning(f"Error extracting features for {url}: {e}")
             continue

    return pd.DataFrame(feature_list), np.array(labels)

def train_and_evaluate(X, y):
    logging.info("Splitting dataset into training and test sets (80/20)...")
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    logging.info("Training Random Forest Classifier...")
    rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
    rf_model.fit(X_train, y_train)
    rf_preds = rf_model.predict(X_test)
    
    logging.info("Training XGBoost Classifier...")
    xgb_model = XGBClassifier(use_label_encoder=False, eval_metric='logloss', random_state=42)
    xgb_model.fit(X_train, y_train)
    xgb_preds = xgb_model.predict(X_test)

    print("\n" + "="*40)
    print("MODEL ACCURACY REPORT")
    print("="*40)
    
    rf_f1 = f1_score(y_test, rf_preds)
    rf_cm = confusion_matrix(y_test, rf_preds)
    print("\n--- Random Forest ---")
    print(f"F1-Score: {rf_f1:.4f}")
    print("Confusion Matrix:\n", rf_cm)

    xgb_f1 = f1_score(y_test, xgb_preds)
    xgb_cm = confusion_matrix(y_test, xgb_preds)
    print("\n--- XGBoost ---")
    print(f"F1-Score: {xgb_f1:.4f}")
    print("Confusion Matrix:\n", xgb_cm)
    print("="*40 + "\n")

    return rf_model, xgb_model

def export_models(rf_model, xgb_model, cnn_model):
    model_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")
    os.makedirs(model_dir, exist_ok=True)
    
    rf_path = os.path.join(model_dir, "rf_model.joblib")
    xgb_path = os.path.join(model_dir, "xgb_model.joblib")
    cnn_path = os.path.join(model_dir, "cnn_model.keras")
    
    logging.info(f"Exporting Random Forest model to {rf_path}...")
    joblib.dump(rf_model, rf_path)
    
    logging.info(f"Exporting XGBoost model to {xgb_path}...")
    joblib.dump(xgb_model, xgb_path)
    
    logging.info(f"Exporting Visual CNN model to {cnn_path}...")
    cnn_model.save(cnn_path)
    logging.info("Background training task completed successfully.")

def run_pipeline(samples_per_class: int = 100):
    logging.info("Starting automated zero-day training pipeline...")
    
    phish_df = fetch_phishing_urls(num_samples=samples_per_class)
    benign_df = fetch_benign_urls(num_samples=samples_per_class)
    
    if len(phish_df) == 0 or len(benign_df) == 0:
        logging.error("Failed to fetch enough data. Aborting training.")
        return
        
    balanced_df = balance_dataset(phish_df, benign_df)
    
    X, y = build_features(balanced_df)
    
    if len(X) == 0:
         logging.error("No features were extracted. Aborting training.")
         return
         
    rf_model, xgb_model = train_and_evaluate(X, y)
    
    # Train the CNN Model using Actual Screenshots
    logging.info("Capturing screenshot representations and training Visual CNN...")
    cnn = build_visual_cnn()
    
    # We need the ordered URLs that match X/y indices
    urls_to_capture = balanced_df['url'].tolist()
    
    from utils.screenshot import get_screenshots_sync
    # get_screenshots_sync returns shape (N, 64, 64, 3)
    X_img = get_screenshots_sync(urls_to_capture, width=64, height=64)
    
    logging.info(f"Captured {len(X_img)} screenshots. Training CNN...")
    cnn.fit(X_img, y, epochs=3, batch_size=32, verbose=1)
    
    export_models(rf_model, xgb_model, cnn)

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description="Automated PhishGuard Training Pipeline")
    parser.add_argument("--samples", type=int, default=100, help="Number of samples to fetch per class")
    args = parser.parse_args()
    
    run_pipeline(samples_per_class=args.samples)
