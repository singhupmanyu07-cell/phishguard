import asyncio
from playwright.async_api import async_playwright
import cv2
import numpy as np
import logging

async def capture_screenshots(urls, width=64, height=64, timeout=15000):
    """
    Captures screenshots of a list of URLs and resizes them for CNN input.
    Returns: A numpy array of shape (N, height, width, 3) containing the image data.
    """
    results = []
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={'width': 1280, 'height': 800},
            ignore_https_errors=True
        )
        
        for idx, url in enumerate(urls):
            try:
                page = await context.new_page()
                # Use a specific timeout and wait until network is mostly idle
                await page.goto(url, timeout=timeout, wait_until='domcontentloaded')
                
                # Take screenshot as bytes
                screenshot_bytes = await page.screenshot()
                
                # Convert to numpy array
                nparr = np.frombuffer(screenshot_bytes, np.uint8)
                img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
                
                # Resize for CNN
                if img is not None:
                    img_resized = cv2.resize(img, (width, height))
                    # Normalize pixel values
                    img_normalized = img_resized.astype('float32') / 255.0
                    results.append(img_normalized)
                else:
                    raise Exception("Decoded image is None")
                    
            except Exception as e:
                logging.warning(f"Failed to capture screenshot for {url}: {e}")
                # Append blank image as fallback
                results.append(np.zeros((height, width, 3), dtype=np.float32))
            finally:
                await page.close()
                
        await browser.close()
        
    return np.array(results)

def get_screenshots_sync(urls, width=64, height=64):
    """Synchronous wrapper for capture_screenshots."""
    return asyncio.run(capture_screenshots(urls, width=width, height=height))
