import os
from flask import Flask, render_template
from flask_login import LoginManager
from datetime import datetime
from config import config
from database import db

# Initialize Flask App
app = Flask(__name__)

# Load configuration
config_name = os.environ.get('FLASK_ENV') or 'development'
app.config.from_object(config.get(config_name, config['default']))

# Initialize Extensions with app
db.init_app(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'auth.login'

# Import Models (after db is initialized)
from models import User, Course, Enrollment, ChatMessage, Lesson, Achievement, Certificate, Review

# Import Blueprints
from routes.auth import auth_bp
from routes.courses import courses_bp
from routes.profile import profile_bp
from routes.chat import chat_bp
from routes.dashboard import dashboard_bp
from routes.advanced import advanced_bp

# Register Blueprints
app.register_blueprint(auth_bp)
app.register_blueprint(courses_bp)
app.register_blueprint(profile_bp)
app.register_blueprint(chat_bp)
app.register_blueprint(dashboard_bp)
app.register_blueprint(advanced_bp)

# User Loader
@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

@app.route('/')
def index():
    return render_template('index.html')

# Create Database Tables
with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
