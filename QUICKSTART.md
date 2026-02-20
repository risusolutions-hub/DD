# Quick Start Guide - AI Learning Platform

Get the AI Learning Platform running in 5 minutes!

## Prerequisites

- Python 3.8 or higher installed
- Basic knowledge of command line/terminal

## Step 1: Navigate to Project Directory

```bash
cd "c:\Risu Asset\VG\DD\app"
```

## Step 2: Create Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

## Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

## Step 4: Initialize Database with Sample Data

```bash
python init_db.py
```

You should see:
```
✓ Demo users created
✓ 10 courses created
✓ Lessons created
✓ Enrollments created

✅ Database initialized successfully!

Demo Credentials:
  Username: demo
  Password: demo123
```

## Step 5: Run the Application

```bash
python app.py
```

You should see:
```
 * Running on http://127.0.0.1:5000
```

## Step 6: Open in Browser

Open your web browser and go to:
```
http://localhost:5000
```

## Login with Demo Account

- **Username:** demo
- **Password:** demo123

Or create your own account by clicking "Sign Up"

## What You Can Do

✅ **Browse Courses**
- View all available courses
- Filter by category
- See course details
- Check ratings and reviews

✅ **Enroll in Courses**
- Click "Enroll" on any course
- Start learning immediately
- Track your progress

✅ **Chat with AI Assistant**
- Ask questions about programming
- Get learning recommendations
- 24/7 support available

✅ **Manage Your Profile**
- Edit your information
- View learning progress
- Track completed courses

✅ **Track Learning Progress**
- See courses in progress
- View completion percentage
- Get learning statistics

## Key Features to Try

1. **Home Page** (`/`)
   - Overview of the platform
   - Featured courses
   - Platform statistics

2. **Courses** (`/courses/`)
   - Browse all courses
   - Filter by category
   - View course details

3. **Dashboard** (`/dashboard/`)
   - Your learning statistics
   - Recent courses
   - Popular courses

4. **AI Chat** (`/chat/`)
   - Ask questions
   - Get instant answers
   - View chat history

5. **Profile** (`/profile/`)
   - View your profile
   - Edit information
   - See enrolled courses

## Sample Demo Courses

The platform comes preloaded with:

- 📚 **Python Fundamentals** - Beginner programming
- 🌐 **JavaScript for Web Development** - JavaScript and web
- ⚛️ **React.js Mastery** - Advanced frontend
- 🤖 **Machine Learning Basics** - AI/ML introduction
- 💾 **SQL for Data Analysis** - Database and SQL
- 🏗️ **Full Stack Web Development** - Complete MERN
- 🧠 **Deep Learning with TensorFlow** - Advanced AI
- 🎨 **HTML & CSS Fundamentals** - Web design basics
- 📊 **Data Science with Pandas** - Data analysis
- 🗣️ **Natural Language Processing** - NLP and text

## Stop the Server

Press `Ctrl + C` in the terminal to stop the Flask server

## Troubleshooting

### Port 5000 Already in Use

Edit `app.py` and change port:
```python
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8000)
```

Then access: `http://localhost:8000`

### Database Already Exists

Delete the database file and reinitialize:
```bash
rm learning_platform.db
python init_db.py
```

### Module Import Errors

Make sure virtual environment is activated:
```bash
# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

Then install again:
```bash
pip install -r requirements.txt
```

## Next Steps

1. **Explore the Code**
   - Read the models in `models.py`
   - Check routes in `routes/` folder
   - Customize templates in `templates/` folder

2. **Add Your Own Content**
   - Add more courses in `init_db.py`
   - Customize the homepage
   - Add new features

3. **Deploy to Production**
   - Follow the deployment section in README.md
   - Use Gunicorn or Docker
   - Set up proper environment variables

4. **Extend with AI**
   - Integrate real AI API (OpenAI, etc.)
   - Add more intelligent responses
   - Build advanced chatbot

## Helpful Links

- Flask Documentation: https://flask.palletsprojects.com/
- SQLAlchemy: https://www.sqlalchemy.org/
- Tailwind CSS: https://tailwindcss.com/
- Font Awesome Icons: https://fontawesome.com/

## Support

Need help?
- Check the main `README.md` for detailed documentation
- Look at the code comments for explanations
- Review the HTML templates for structure

## Happy Learning! 🚀

You now have a complete AI learning platform ready to customize and deploy!
