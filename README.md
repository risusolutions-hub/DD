# AI Learning Platform

A comprehensive AI-powered learning platform built with Flask and SQLite. Features user authentication, course management, lesson tracking, and AI-powered chat support.

## Features

✨ **Complete Learning Management System**
- User authentication (Login/Signup)
- User profiles with profile editing
- Course catalog with categories
- Course enrollment and progress tracking
- Lesson management with video support
- Dashboard with learning analytics
- 24/7 AI Chat Assistant with basic QA responses
- Responsive design using Tailwind CSS

## Tech Stack

**Backend:**
- Flask 2.3.3
- Flask-SQLAlchemy (ORM)
- Flask-Login (Authentication)
- SQLite (Database)
- Python 3.8+

**Frontend:**
- HTML5
- CSS3
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Font Awesome Icons (via CDN)

## Project Structure

```
app/
├── app.py                 # Main Flask application
├── models.py             # Database models
├── requirements.txt      # Python dependencies
├── init_db.py           # Database initialization script
├── routes/              # Blueprint route handlers
│   ├── auth.py         # Authentication routes
│   ├── courses.py      # Course management routes
│   ├── profile.py      # User profile routes
│   ├── chat.py         # Chat functionality routes
│   └── dashboard.py    # Dashboard routes
├── templates/          # HTML templates
│   ├── base.html       # Base template with navigation
│   ├── index.html      # Home page
│   ├── login.html      # Login page
│   ├── signup.html     # Signup page
│   ├── dashboard.html  # User dashboard
│   ├── courses.html    # Course listing
│   ├── course_detail.html # Course detail page
│   ├── lesson.html     # Lesson view page
│   ├── profile.html    # User profile page
│   ├── edit_profile.html # Profile edit page
│   ├── my_courses.html # User's enrolled courses
│   ├── settings.html   # User settings
│   └── chat.html       # AI chat interface
└── static/            # Static assets
    ├── css/
    │   └── style.css   # Custom CSS styles
    └── js/
        └── main.js     # Main JavaScript file
```

## Installation

### 1. Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Git

### 2. Clone/Download the Project

```bash
cd "c:\Risu Asset\VG\DD\app"
```

### 3. Create Virtual Environment

```bash
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 4. Install Dependencies

```bash
pip install -r requirements.txt
```

### 5. Initialize Database

```bash
python init_db.py
```

This will:
- Create the database schema
- Add 10 sample courses
- Create 2 demo users
- Add sample lessons and enrollments

### 6. Run the Application

```bash
python app.py
```

The application will start on `http://localhost:5000`

## Demo Credentials

After running `init_db.py`, use these credentials to login:

**User 1:**
- Username: `demo`
- Password: `demo123`

**User 2:**
- Username: `john`
- Password: `password123`

## Features Documentation

### Authentication
- **Signup**: Create new user account with email validation
- **Login**: Secure login with password hashing
- **Logout**: Session management and logout
- **Password Recovery**: (Can be extended)

### Courses
- Browse all available courses
- Filter courses by category
- View course details and lessons
- Enroll in courses
- Track enrollment progress
- Mark lessons as complete
- View course content

### User Profile
- View personal profile
- Edit profile information
- Change password
- View enrollment statistics
- Track learning progress
- Download learning certificates

### Chat Support
- AI-powered learning assistant
- Basic QA system with knowledge base
- Topic-based conversations
- Chat history tracking
- Chat message persistence
- Clear chat history
- 24/7 availability

### Dashboard
- Learning statistics (total courses, completed, in progress)
- Progress visualization
- Popular courses recommendation
- Recent activity tracking
- Quick course access

## AI Chat Knowledge Base

The chat system includes built-in responses for:
- Python programming
- JavaScript programming
- Web development
- Machine learning
- Databases
- Git and version control
- General programming questions

### How Chat Works

1. User sends a message
2. System analyzes keywords in the message
3. Returns relevant response from knowledge base
4. Conversation is saved to database
5. User can view chat history anytime

### Extending Chat Knowledge Base

Edit the `KNOWLEDGE_BASE` dictionary in `routes/chat.py`:

```python
KNOWLEDGE_BASE = {
    'your_topic': [
        'Response 1',
        'Response 2',
        'Response 3'
    ]
}
```

## Customization

### Change Secret Key
In `app.py`, update:
```python
app.config['SECRET_KEY'] = 'your-new-secret-key'
```

### Customize Styling
- Modify `static/css/style.css` for custom CSS
- Edit templates to change HTML structure
- Tailwind CSS classes are used throughout

### Add New Features
1. Create new routes in `routes/` folder
2. Register blueprint in `app.py`
3. Create corresponding templates in `templates/`
4. Add any new models in `models.py`

## Database Models

### User
- username
- email
- password_hash
- full_name
- bio
- avatar
- created_at
- updated_at

### Course
- title
- description
- category
- level
- duration
- instructor
- image_url
- price
- rating
- total_students

### Lesson
- course_id (FK)
- title
- content
- video_url
- order
- created_at

### Enrollment
- user_id (FK)
- course_id (FK)
- progress (0-100%)
- completed (bool)
- enrolled_at
- completed_at

### ChatMessage
- user_id (FK)
- message
- response
- topic
- created_at

## API Endpoints

### Authentication
- `POST /signup` - Create new account
- `POST /login` - Login user
- `GET /logout` - Logout user

### Courses
- `GET /courses/` - List all courses
- `GET /courses/<id>` - View course details
- `POST /courses/<id>/enroll` - Enroll in course
- `GET /courses/<course_id>/lesson/<lesson_id>` - View lesson

### Profile
- `GET /profile/` - View profile
- `GET /profile/edit` - Edit profile form
- `POST /profile/edit` - Update profile
- `GET /profile/my-courses` - View enrolled courses

### Chat
- `GET /chat/` - Chat interface
- `POST /chat/send` - Send message to AI
- `GET /chat/history` - Get chat history
- `POST /chat/clear` - Clear chat history

### Dashboard
- `GET /dashboard/` - User dashboard

## Performance Tips

1. **Database Optimization**
   - Indexes are automatically created on foreign keys
   - Add custom indexes for frequently queried columns

2. **Caching**
   - Cache popular courses
   - Cache course categories
   - Implement Redis for session caching

3. **Static Files**
   - Enable gzip compression
   - Minify CSS and JavaScript
   - Use CDN for static assets

4. **Image Optimization**
   - Compress course images
   - Use lazy loading for images
   - Serve appropriate sizes for different devices

## Security Considerations

1. **Password Security**
   - Passwords are hashed using Werkzeug
   - Use strong, unique passwords
   - Never store passwords in plain text

2. **Session Management**
   - Use secure session cookies
   - Set appropriate session timeout
   - Validate user authentication

3. **Input Validation**
   - Validate all user inputs
   - Use Flask-WTF for form protection
   - Sanitize user data

4. **Database Security**
   - Use parameterized queries (SQLAlchemy)
   - Implement proper access controls
   - Regular backups

## Deployment

### Using Gunicorn
```bash
pip install gunicorn
gunicorn app:app
```

### Using Docker
```bash
docker build -t ai-learning-platform .
docker run -p 5000:5000 ai-learning-platform
```

### Environment Variables
Create `.env` file:
```
FLASK_ENV=production
SECRET_KEY=your-secret-key
DATABASE_URL=sqlite:///learning_platform.db
```

## Troubleshooting

### Port Already in Use
```bash
# Change port in app.py
if __name__ == '__main__':
    app.run(port=8000)
```

### Database Issues
```bash
# Reset database
rm instance/learning_platform.db
python init_db.py
```

### Module Not Found
```bash
# Ensure virtual environment is activated
pip install -r requirements.txt
```

## Future Enhancements

- [ ] Real AI integration (OpenAI API, Hugging Face)
- [ ] Video hosting and streaming
- [ ] Live instructor sessions
- [ ] Discussion forums
- [ ] Peer code review
- [ ] Gamification (badges, leaderboards)
- [ ] Mobile app
- [ ] Email notifications
- [ ] Payment integration
- [ ] Analytics dashboard
- [ ] Certificate generation
- [ ] Advanced search and filtering

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - Feel free to use for personal and commercial projects.

## Support

For issues, questions, or suggestions:
- Create an issue in the repository
- Contact: info@ailearning.com
- Phone: +1 (555) 123-4567

## Credits

Built with ❤️ using Flask and modern web technologies.

---

**Happy Learning! 🚀**
