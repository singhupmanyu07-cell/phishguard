@echo off
echo ===================================================
echo PhishGuard Zero-Day Protection
echo Background Machine Learning Training Initiated
echo ===================================================
echo.
echo Starting data ingestion from PhishTank and Tranco...
echo Extracting Network and Lexical Features...
echo Training Random Forest and XGBoost Models...

cd backend
call venv\Scripts\activate.bat
start /B python train_models.py --samples 500 > training_log.txt 2>&1

echo.
echo Process is running in the background.
echo Check backend\training_log.txt for progress.
echo The new models will automatically save to backend\models\ when complete.
echo ===================================================
pause
