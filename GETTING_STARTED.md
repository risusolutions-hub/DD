# Getting Started Guide - AI Learning Platform

Welcome to your AI Learning Platform! This guide will help you get the most out of the system.

## 🚀 First Time Setup (5 Minutes)

### 1. Navigate to Project Directory
```bash
cd "c:\Risu Asset\VG\DD\app"
```

### 2. Setup & Run

**Windows (One Command):**
```bash
run.bat
```

**Mac/Linux (One Command):**
```bash
bash run.sh
```

**Manual Setup:**
```bash
# Create environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate
# Activate (Mac/Linux)
source venv/bin/activate

# Install packages
pip install -r requirements.txt

# Initialize database
python init_db.py

# Start server
python app.py
```

### 3. Access the Platform
Open browser: **http://localhost:5000**

## 👤 First Login

**Demo Account:**
- Username: `demo`
- Password: `demo123`

OR create your own account using "Sign Up"

## 📚 Exploring the Platform

### Home Page (/)
- Overview of the platform
- Featured courses
- Platform statistics
- Quick links

### Courses Page (/courses/)
- Browse all available courses
- Filter by category
- See course details
- Enroll in courses

**Categories Available:**
- Programming (Python, JavaScript, SQL)
- Web Development (HTML, CSS, React, Full Stack)
- AI & Machine Learning (ML Basics, Deep Learning, NLP)

### Enroll in a Course

1. Go to **Courses** page
2. Click on any course
3. Click **"Enroll Now"** button
4. You're now enrolled! 🎉

### View Course Lessons

1. After enrolling, click **"Continue Learning"**
2. You'll see all lessons in the course
3. Click any lesson to open it
4. Read the lesson content
5. Click **"Mark as Complete"** when done
6. Your progress updates automatically

### Dashboard (/dashboard/)

Your personal learning hub showing:
- **Statistics**
  - Total courses enrolled
  - Completed courses
  - Courses in progress
  - Average progress %
- **Recent Courses** - Quick access to courses you're working on
- **Popular Courses** - Trending courses to explore
- **Recent Chat** - Your recent AI chat history

### Chat Feature (/chat/)

**How to Use:**
1. Go to **Chat** in navigation
2. Type your question in the message box
3. Select a topic (General, Python, JavaScript, etc.)
4. Click **Send** or press Enter
5. AI assistant responds instantly
6. Your conversation is saved

**Example Questions:**
- "What is a Python function?"
- "How do I use React hooks?"
- "Explain CSS grid"
- "What is machine learning?"
- "How to use Git?"

The AI analyzes your question and provides relevant responses from our knowledge base.

### Your Profile (/profile/)

**View Your Info:**
- Username
- Email
- Full name
- Member since date
- Learning statistics

**Edit Profile (/profile/edit)**
- Change username/email
- Add full name
- Write bio
- Change password

**My Courses (/profile/my-courses)**
- Courses in progress
- Completed courses
- Progress bars for each course
- Quick access to resume learning

**Settings (/profile/settings)**
- Notification preferences
- Privacy settings
- Account management

## 🎓 Sample Learning Path

### Week 1: Fundamentals
1. **Enroll** in "HTML & CSS Fundamentals"
2. **Complete** all lessons
3. **Ask Questions** in Chat about HTML/CSS
4. **Mark Complete** when done

### Week 2: Programming
1. **Enroll** in "Python Fundamentals" or "JavaScript for Web Development"
2. **Complete** lessons progressively
3. **Use Chat** for help with concepts
4. **Track** your progress in Dashboard

### Week 3: Advanced Topics
1. **Enroll** in "React.js Mastery" or higher-level course
2. **Apply** what you learned
3. **Chat** for clarification
4. **Check** progress towards completion

## 💡 Tips & Tricks

### 1. Track Progress Effectively
- Complete lessons regularly
- Check dashboard weekly
- Note your progress percentage
- Celebrate course completions

### 2. Use Chat Wisely
- Ask specific questions
- Select relevant topic
- Review chat history
- Learn from each interaction

### 3. Plan Your Learning
- **Browse** all courses first
- **Choose** courses matching your goals
- **Set** a learning schedule
- **Complete** one course before starting another

### 4. Maximize Learning
- **Read** all lesson content carefully
- **Review** completed lessons
- **Ask questions** in chat
- **Practice** concepts learned
- **Share** your progress

## 🔧 Common Tasks

### How to Change Your Password
1. Go to **Profile** → **Edit Profile**
2. Scroll to "Change Password" section
3. Enter new password
4. Click **Save Changes**

### How to See Your Progress
1. Go to **Dashboard**
2. See "Average Progress" card at top
3. View each course's progress bar
4. Check "My Courses" for detailed progress

### How to Clear Chat History
1. Go to **Chat**
2. Click **Clear History** (trash icon)
3. Confirm in popup
4. All messages are deleted

### How to Download Your Certificate
After completing a course:
1. Go to **My Courses**
2. Find completed course
3. Click **View Certificate** (when available)
4. Print or download

## 📱 Mobile Usage

The platform is fully responsive:
- **Hamburger Menu** on mobile
- **Touch Friendly** buttons
- **Readable Text** at all sizes
- **Responsive Images**
- **Mobile Navigation** at top

Just open any course on your phone and learn on the go!

## ⚠️ Important Notes

### Virtual Environment
- Always activate before running:
  - Windows: `venv\Scripts\activate`
  - Mac/Linux: `source venv/bin/activate`

### Database
- Don't delete `learning_platform.db` unless resetting
- Backup your database before major changes
- Database stores all user data and progress

### Admin Features
Demo account has normal user permissions. To add admin features:
- Edit models.py to add `is_admin` field
- Update routes for admin checks
- Create admin panel template

## 🔐 Security Reminders

- ✅ Use strong passwords
- ✅ Don't share your login credentials
- ✅ Logout when using shared computers
- ✅ Change password regularly
- ✅ Keep contact info updated

## 🐛 Troubleshooting

### Can't Access http://localhost:5000
- Make sure app is running in terminal
- Check for error messages in terminal
- Try different port (8000, 3000)
- Restart the app

### Can't Login
- Verify username/password spelling
- Create new account if forgotten
- Check that database was initialized

### Pages Look Broken
- Hard refresh browser: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
- Try different browser
- Check console for errors (F12)

### Chat Not Working
- Refresh the page
- Check browser console for errors (F12)
- Verify internet connection
- Restart the app

### Database Errors
- Stop app: Ctrl+C
- Delete database: `del *.db`
- Reinitialize: `python init_db.py`
- Restart app: `python app.py`

## 📞 Need Help?

1. **Read the Docs**
   - README.md - Full documentation
   - QUICKSTART.md - Quick reference
   - INSTALLATION.md - Setup help

2. **Check Code**
   - Templates in `templates/` folder
   - Routes in `routes/` folder
   - Models in `models.py`

3. **Review Comments**
   - All code has comments
   - Templates have sections marked
   - Routes explain functionality

## 🎯 Your Learning Goals

Set realistic goals:

**Week 1:**
- [ ] Setup platform
- [ ] Explore all features
- [ ] Enroll in first course
- [ ] Complete 2 lessons

**Week 2:**
- [ ] Continue first course
- [ ] Ask questions in chat
- [ ] Try another course
- [ ] Complete first course

**Week 3:**
- [ ] Complete certification
- [ ] Start advanced course
- [ ] Build on knowledge
- [ ] Make learning plan

## 🎊 Success Checklist

You're ready to start when you have:

- [ ] Python installed
- [ ] Virtual environment created
- [ ] Dependencies installed
- [ ] Database initialized
- [ ] App running without errors
- [ ] Can access http://localhost:5000
- [ ] Can login with demo account
- [ ] Can browse courses
- [ ] Can enroll in course
- [ ] Can chat with AI assistant

## 🚀 Next Steps

1. **Start Learning**
   - Enroll in your first course today
   - Set a learning schedule
   - Commit to completing courses

2. **Customize**
   - Add your own courses
   - Modify AI responses
   - Change styling

3. **Extend**
   - Add more features
   - Integrate real AI
   - Deploy to cloud

4. **Share**
   - Invite others to learn
   - Share your progress
   - Build learning community

---

## 📚 Additional Resources

**Python Learning:**
- https://www.python.org/
- https://docs.python.org/

**Web Development:**
- https://developer.mozilla.org/
- https://www.w3schools.com/

**Machine Learning:**
- https://www.tensorflow.org/
- https://scikit-learn.org/

**Framework Documentation:**
- Flask: https://flask.palletsprojects.com/
- SQLAlchemy: https://www.sqlalchemy.org/
- Tailwind CSS: https://tailwindcss.com/

---

**Happy Learning! 🎓**

Start with step 1 above and you'll be up and running in minutes!
