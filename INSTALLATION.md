# Installation Guide - AI Learning Platform

Complete step-by-step guide to install and run the AI Learning Platform.

## System Requirements

- **Operating System**: Windows, macOS, or Linux
- **Python**: Version 3.8 or higher
- **RAM**: At least 2GB free
- **Storage**: At least 500MB free

## Step 1: Verify Python Installation

### Windows:
```bash
python --version
```

### macOS/Linux:
```bash
python3 --version
```

If Python is not installed, download from: https://www.python.org/downloads/

## Step 2: Navigate to Project Directory

### Windows Command Prompt:
```bash
cd "c:\Risu Asset\VG\DD\app"
```

### macOS/Linux Terminal:
```bash
cd "/path/to/app"
```

## Step 3: Setup Virtual Environment

A virtual environment isolates project dependencies from your system Python.

### Windows:
```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
venv\Scripts\activate
```

### macOS/Linux:
```bash
# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate
```

You should see `(venv)` at the beginning of your terminal prompt.

## Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

This installs:
- Flask 2.3.3
- Flask-SQLAlchemy 3.0.5
- Flask-Login 0.6.2
- Werkzeug 2.3.7

## Step 5: Initialize Database

**Option A: Automated (Recommended)**

### Windows:
```bash
python init_db.py
```

### macOS/Linux:
```bash
python3 init_db.py
```

### Option B: Using Startup Scripts

### Windows:
```bash
run.bat
```

### macOS/Linux:
```bash
bash run.sh
```

Expected output:
```
✓ Demo users created
✓ 10 courses created
✓ Lessons created
✓ Enrollments created

✅ Database initialized successfully!
```

## Step 6: Run the Application

### Option A: Direct Command

```bash
python app.py
```

### Option B: Using Startup Script

**Windows:**
```bash
run.bat
```

**macOS/Linux:**
```bash
bash run.sh
```

### Option C: Using Flask CLI (Advanced)

```bash
set FLASK_APP=app.py
set FLASK_ENV=development
flask run
```

## Step 7: Access the Application

1. Open your web browser
2. Go to: `http://localhost:5000`
3. You should see the AI Learning Platform homepage

## First Login

Use the demo credentials:
- **Username**: demo
- **Password**: demo123

Or create your own account by clicking "Sign Up"

## Verify Installation

Check that all features are working:

### ✅ Authentication
- [ ] Login with demo account
- [ ] View profile
- [ ] Logout

### ✅ Courses
- [ ] Browse courses page
- [ ] View course details
- [ ] Enroll in a course

### ✅ Lessons
- [ ] View enrolled course
- [ ] Open a lesson
- [ ] Mark lesson as complete

### ✅ Chat
- [ ] Send a message to AI
- [ ] Receive response
- [ ] Check chat history

### ✅ Dashboard
- [ ] View learning statistics
- [ ] See enrolled courses
- [ ] View popular courses

## Troubleshooting

### Issue: Command Not Found

**Solution**: Make sure virtual environment is activated
```bash
# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

### Issue: Port 5000 Already in Use

**Solution**: Use a different port
```bash
# Edit app.py and change:
if __name__ == '__main__':
    app.run(debug=True, port=8000)

# Then access: http://localhost:8000
```

### Issue: Database Already Exists

**Solution**: Reset the database
```bash
# Windows
del learning_platform.db
python init_db.py

# Mac/Linux
rm learning_platform.db
python3 init_db.py
```

### Issue: Module Import Error

**Solution**: Reinstall dependencies
```bash
pip install --upgrade -r requirements.txt
```

### Issue: Template Not Found

**Solution**: Make sure you're in the correct directory
```bash
# The app.py file should be in this directory
cd "c:\Risu Asset\VG\DD\app"
```

### Issue: Database Error

**Solution**: Check database permissions
```bash
# On Linux/Mac, ensure proper permissions:
chmod 755 learning_platform.db
```

## Managing the Application

### Stop the Server

Press `Ctrl + C` in the terminal

### Deactivate Virtual Environment

```bash
deactivate
```

### Restart the Server

```bash
python app.py
```

## Environment Variables (Optional)

Create a `.env` file for configuration:

```
FLASK_ENV=development
FLASK_APP=app.py
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///learning_platform.db
```

## Advanced Setup

### Using Gunicorn (Production)

```bash
pip install gunicorn
gunicorn app:app
```

### Using Docker

```bash
# Build image
docker build -t ai-learning-platform .

# Run container
docker run -p 5000:5000 ai-learning-platform
```

### Using Nginx as Reverse Proxy

Recommended for production deployments.

See the README.md for detailed deployment instructions.

## Performance Testing

Monitor your application:

```bash
# Install monitoring tool
pip install flask-debugtoolbar

# Add to app.py
from flask_debugtoolbar import DebugToolbarExtension
toolbar = DebugToolbarExtension(app)
```

## Security Checklist

Before deploying:

- [ ] Change SECRET_KEY in config.py
- [ ] Set FLASK_ENV to production
- [ ] Enable HTTPS
- [ ] Set up proper database backups
- [ ] Configure firewall
- [ ] Use environment variables for secrets
- [ ] Enable CSRF protection
- [ ] Set up rate limiting
- [ ] Monitor and log errors

## Updating Dependencies

```bash
# Update all packages
pip install --upgrade -r requirements.txt

# Generate new requirements file
pip freeze > requirements.txt
```

## Getting Help

### Common Issues:
- Check the README.md for detailed documentation
- Review the QUICKSTART.md for quick reference
- Look at code comments in source files
- Check Flask documentation: https://flask.palletsprojects.com/

### Contacting Support:
- Email: info@ailearning.com
- Phone: +1 (555) 123-4567

## Next Steps

1. **Customize the Platform**
   - Edit templates in `templates/`
   - Modify styles in `static/css/`
   - Add your own courses in `init_db.py`

2. **Add Features**
   - Create new routes in `routes/`
   - Add models in `models.py`
   - Create new templates

3. **Deploy to Production**
   - Use Gunicorn and Nginx
   - Set up SSL/HTTPS
   - Configure database backups
   - Monitor application

4. **Extend with Real AI**
   - Integrate OpenAI API
   - Add Hugging Face models
   - Build advanced chatbot

## Success Checklist

- [ ] Python 3.8+ installed
- [ ] Virtual environment created and activated
- [ ] Dependencies installed
- [ ] Database initialized
- [ ] Application running without errors
- [ ] Can access http://localhost:5000
- [ ] Can login with demo account
- [ ] Can browse courses
- [ ] Can enroll in courses
- [ ] Can chat with AI assistant

**Congratulations! Your AI Learning Platform is ready to use!** 🎉

---

For more information, see README.md or QUICKSTART.md
