from playwright.async_api import async_playwright
import cv2
import numpy as np
import os

async def extract_visual_features(url: str):
    """
    Visual Spoofer Detection (35 pts).
    Takes a headless screenshot to analyze logo presence/page structure for PyTorch/TF.
    """
    points = 35
    details = []
    screenshot_path = "temp_screenshot.png"
    
    try:
        async with async_playwright() as p:
            browser = await p.chromium.launch(headless=True)
            context = await browser.new_context(
                user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            )
            page = await context.new_page()
            
            # 10s timeout to prevent hanging on dead links, wait_until 'domcontentloaded' to avoid waiting for heavy network resources
            await page.goto(url, timeout=10000, wait_until='domcontentloaded')
            await page.screenshot(path=screenshot_path)
            await browser.close()
            
            # Pass image to the CNN Model
            img = cv2.imread(screenshot_path)
            if img is not None:
                img_resized = cv2.resize(img, (64, 64))
                img_normalized = img_resized.astype('float32') / 255.0
                img_tensor = np.expand_dims(img_normalized, axis=0)
                
                # Check for trained model
                model_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "models", "cnn_model.keras")
                if os.path.exists(model_path):
                    import tensorflow as tf
                    cnn = tf.keras.models.load_model(model_path)
                    prediction = cnn.predict(img_tensor, verbose=0)[0][0]
                    if prediction > 0.5:
                        points -= 30
                        details.append(f"CNN detected suspicious visual structures (Confidence: {prediction:.2f})")
                    else:
                        details.append("CNN verified visual layout as benign")
                else:
                    details.append("CNN model weights not found. Falling back to heuristic standard deviation.")
                    std_dev = np.std(img)
                    if std_dev < 15.0:
                        points -= 20
                        details.append("Visual analysis indicates a suspiciously blank or uniform page")
            
    except Exception as e:
        points -= 5 # Mild penalty for failure, since many safe sites block crawlers
        error_msg = str(e)
        details.append(f"Visual crawler blocked or timed out: {error_msg}")
        
    return {
        "score": max(0, points),
        "details": details
    }
