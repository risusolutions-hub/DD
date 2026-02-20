# Project File Structure - AI Learning Platform

Complete file structure of the AI Learning Platform for reference and navigation.

## 📁 Root Directory
```
c:\Risu Asset\VG\DD\
├── README.md                      # Main comprehensive documentation
├── QUICKSTART.md                 # 5-minute quick start guide
├── INSTALLATION.md               # Detailed installation guide
├── GETTING_STARTED.md           # User guide for using the platform
├── PROJECT_SUMMARY.md           # Project overview and features
├── FILE_STRUCTURE.md            # This file
├── .gitignore                   # Git ignore rules
└── app/                         # Main application directory
```

## 📂 App Directory Structure
```
app/
├── app.py                    # Main Flask application entry point
├── config.py                # Configuration management (dev, prod, test)
├── models.py                # Database models (User, Course, Lesson, etc.)
├── init_db.py               # Database initialization script with sample data
├── requirements.txt         # Python package dependencies
├── run.bat                  # Windows startup script
├── run.sh                   # macOS/Linux startup script
├── learning_platform.db     # SQLite database (created after init)
├── routes/                  # Blueprint route modules
├── templates/               # HTML templates
└── static/                  # Static assets (CSS, JavaScript)
```

## 🔀 Routes Module
```
routes/
├── __init__.py              # Package initialization
├── auth.py                  # Authentication routes
│   ├── /signup              # User registration
│   ├── /login               # User login
│   └── /logout              # User logout
├── courses.py               # Course management routes
│   ├── /courses/            # Course listing
│   ├── /courses/<id>        # Course details
│   ├── /courses/<id>/enroll # Enroll in course
│   └── /courses/<id>/lesson/<id> # View lesson
├── profile.py               # User profile routes
│   ├── /profile/            # View profile
│   ├── /profile/edit        # Edit profile
│   ├── /profile/my-courses  # View enrolled courses
│   └── /profile/settings    # User settings
├── chat.py                  # AI chat routes
│   ├── /chat/               # Chat interface
│   ├── /chat/send           # Send message
│   ├── /chat/history        # Chat history
│   └── /chat/clear          # Clear history
└── dashboard.py             # User dashboard routes
    └── /dashboard/          # Learning dashboard
```

## 📄 Templates (HTML Files)
```
templates/
├── base.html                # Base template with navigation & footer
├── index.html               # Home page
├── login.html               # Login page
├── signup.html              # Registration page
├── dashboard.html           # User dashboard
│   ├── Statistics cards
│   ├── Recent courses
│   └── Popular courses
├── courses.html             # Course listing & browsing
│   ├── Course grid
│   ├── Filter options
│   └── Pagination
├── course_detail.html       # Individual course page
│   ├── Course info
│   ├── Lessons list
│   └── Enroll button
├── lesson.html              # Lesson view page
│   ├── Video player
│   ├── Lesson content
│   ├── Lessons sidebar
│   └── Complete button
├── profile.html             # User profile page
│   ├── Profile info
│   └── Statistics
├── edit_profile.html        # Profile editing form
│   ├── Username/email input
│   ├── Bio/name fields
│   └── Password change
├── my_courses.html          # Enrolled courses page
│   ├── In progress courses
│   └── Completed courses
├── settings.html            # User settings page
│   ├── Notifications
│   ├── Privacy settings
│   └── Account options
└── chat.html                # AI chat interface
    ├── Chat sidebar
    ├── Message history
    └── Chat input
```

## 🎨 Static Assets

### CSS Files
```
static/css/
└── style.css                # Custom CSS styles (400+ lines)
    ├── Base styles
    ├── Alert messages
    ├── Loading animations
    ├── Card styles
    ├── Button effects
    ├── Progress bars
    ├── Chat styling
    ├── User avatars
    ├── Responsive design
    └── Media queries
```

**Key CSS Classes:**
- `.card-hover` - Card hover effects
- `.badge` - Badge components
- `.alert` - Alert messages
- `.progress` - Progress bars
- `.chat-bubble` - Chat styling
- `.gradient-text` - Text gradients
- `.user-avatar` - User profile avatars

### JavaScript Files
```
static/js/
└── main.js                  # Main JavaScript file (400+ lines)
    ├── Mobile menu toggle
    ├── Form validation
    ├── API helper functions
    ├── Local storage utilities
    ├── Toast notifications
    ├── Debounce/throttle
    ├── Table utilities
    ├── Image lazy loading
    ├── Keyboard shortcuts
    └── Event listeners
```

**Key JavaScript Functions:**
- `validateForm()` - Form validation
- `apiCall()` - AJAX requests
- `showNotification()` - Toast messages
- `filterItems()` - Search/filter
- `lazyLoadImages()` - Image loading
- `copyToClipboard()` - Copy to clipboard
- `Storage.*` - LocalStorage helpers

## 🗄️ Database Models

### Users Table
```
users
├── id (Primary Key)
├── username (Unique)
├── email (Unique)
├── password_hash
├── full_name
├── bio
├── avatar
├── created_at
└── updated_at
```

### Courses Table
```
courses
├── id (Primary Key)
├── title
├── description
├── category
├── level
├── duration
├── instructor
├── image_url
├── price
├── rating
├── total_students
└── created_at
```

### Lessons Table
```
lessons
├── id (Primary Key)
├── course_id (Foreign Key → courses)
├── title
├── content
├── video_url
├── order
└── created_at
```

### Enrollments Table
```
enrollments
├── id (Primary Key)
├── user_id (Foreign Key → users)
├── course_id (Foreign Key → courses)
├── progress (0-100%)
├── completed (Boolean)
├── enrolled_at
└── completed_at
```

### ChatMessages Table
```
chat_messages
├── id (Primary Key)
├── user_id (Foreign Key → users)
├── message
├── response
├── topic
└── created_at
```

## 📋 Configuration Files

### requirements.txt
```
Flask==2.3.3
Flask-SQLAlchemy==3.0.5
Flask-Login==0.6.2
Werkzeug==2.3.7
```

### config.py
```
Config (Base)
├── Development
├── Production
└── Testing
```

### .gitignore
```
- Python cache files
- Virtual environment
- IDE configs
- Database file
- Environment variables
- OS files
```

## 🚀 Entry Points

### Main Application Start
```
app.py → Flask(__name__)
├── Config loading
├── Database initialization
├── Blueprint registration
├── User loader
└── Route definitions
```

### Database Initialization
```
init_db.py
├── Drop existing tables
├── Create new tables
├── Create demo users
├── Create sample courses
├── Create sample lessons
└── Create sample enrollments
```

### Startup Scripts
```
Windows: run.bat
├── Create venv
├── Activate venv
├── Install requirements
├── Initialize database
└── Start app

macOS/Linux: run.sh
├── Create venv
├── Activate venv
├── Install requirements
├── Initialize database
└── Start app
```

## 📊 File Sizes & Line Counts

| File | Type | Lines | Purpose |
|------|------|-------|---------|
| app.py | Python | 53 | Main application |
| models.py | Python | 92 | Database models |
| config.py | Python | 47 | Configuration |
| init_db.py | Python | 150+ | Sample data |
| routes/auth.py | Python | 80+ | Authentication |
| routes/courses.py | Python | 120+ | Course management |
| routes/profile.py | Python | 90+ | User profiles |
| routes/chat.py | Python | 150+ | Chat feature |
| routes/dashboard.py | Python | 50+ | Dashboard |
| base.html | HTML | 150+ | Base template |
| index.html | HTML | 120+ | Home page |
| courses.html | HTML | 100+ | Course listing |
| course_detail.html | HTML | 130+ | Course detail |
| lesson.html | HTML | 140+ | Lesson view |
| style.css | CSS | 450+ | Custom styles |
| main.js | JavaScript | 400+ | Interactive features |

## 🔗 Key Relationships

```
Users
├── → Enrollments (1:Many)
│   └── → Courses (via Enrollment)
├── → ChatMessages (1:Many)
└── → Sessions

Courses
├── → Lessons (1:Many)
├── → Enrollments (1:Many)
│   └── → Users (via Enrollment)
└── → Categories

Lessons
├── ← Courses (1:Many)
└── Content

Enrollments
├── ← Users (Many:1)
├── ← Courses (Many:1)
└── Progress tracking

ChatMessages
└── → Users
```

## 📞 File Modification Guide

### To Add New Courses
1. Edit: `init_db.py`
2. Add to: `courses_data` list
3. Run: `python init_db.py`

### To Customize Chat AI
1. Edit: `routes/chat.py`
2. Modify: `KNOWLEDGE_BASE` dictionary
3. Add: New topics/responses

### To Change Styling
1. Edit: `static/css/style.css`
2. Or modify: Templates with Tailwind CSS
3. Restart: Flask app

### To Add New Features
1. Create: Route in `routes/` folder
2. Create: Template in `templates/`
3. Register: Blueprint in `app.py`
4. Update: Navigation in `base.html`

### To Extend Database
1. Edit: `models.py`
2. Add: New model class
3. Create: Database migration (if needed)
4. Update: Routes to use new model

## 🎯 Usage Priority

**Essential Files (Must Know):**
1. `app.py` - Start here
2. `models.py` - Understand data
3. `init_db.py` - Setup data
4. `routes/` - Feature logic
5. `templates/` - Front-end

**Customization Files:**
1. `static/css/style.css` - Styling
2. `routes/chat.py` - Chat responses
3. `templates/` - Layout changes
4. `config.py` - Configuration

**Advanced Files:**
1. `init_db.py` - More sample data
2. Model relationships - Complex queries
3. JavaScript - Advanced interactions

## 📚 Documentation Map

| Question | Resource |
|----------|----------|
| How do I start? | QUICKSTART.md |
| How do I install? | INSTALLATION.md |
| How do I use it? | GETTING_STARTED.md |
| Where is feature X? | This file + README.md |
| How do I modify Y? | File header comments + guides |
| What are all features? | PROJECT_SUMMARY.md |

---

**Complete file structure overview above! Use this to navigate and understand the codebase.**
