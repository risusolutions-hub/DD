# Database initialization module
from flask_sqlalchemy import SQLAlchemy

# Create database instance without app context
# This allows models and app to import db without circular imports
db = SQLAlchemy()
