@echo off
REM AI Learning Platform - Windows Startup Script

echo.
echo ============================================
echo   AI Learning Platform Startup
echo ============================================
echo.

REM Check if virtual environment exists
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat
echo.

REM Install required packages
echo Installing dependencies...
pip install -r requirements.txt -q
echo.

REM Check if database exists
if not exist "learning_platform.db" (
    echo Initializing database with sample data...
    python init_db.py
    echo.
)

REM Start the Flask server
echo.
echo ============================================
echo   Starting Flask Development Server
echo ============================================
echo.
echo Server will run at: http://localhost:5000
echo.
echo Demo Credentials:
echo   Username: demo
echo   Password: demo123
echo.
echo Press Ctrl+C to stop the server
echo ============================================
echo.

python app.py

pause
