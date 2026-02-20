#!/bin/bash

# AI Learning Platform - macOS/Linux Startup Script

echo ""
echo "============================================"
echo "   AI Learning Platform Startup"
echo "============================================"
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    echo ""
fi

# Activate virtual environment
echo "Activating virtual environment..."
source venv/bin/activate
echo ""

# Install required packages
echo "Installing dependencies..."
pip install -q -r requirements.txt
echo ""

# Check if database exists
if [ ! -f "learning_platform.db" ]; then
    echo "Initializing database with sample data..."
    python init_db.py
    echo ""
fi

# Start the Flask server
echo ""
echo "============================================"
echo "   Starting Flask Development Server"
echo "============================================"
echo ""
echo "Server will run at: http://localhost:5000"
echo ""
echo "Demo Credentials:"
echo "   Username: demo"
echo "   Password: demo123"
echo ""
echo "Press Ctrl+C to stop the server"
echo "============================================"
echo ""

python app.py

read -p "Press Enter to exit..."
