from flask import Blueprint, render_template, redirect, url_for
from flask_login import login_required, current_user
from models import Enrollment, Course, ChatMessage

dashboard_bp = Blueprint('dashboard', __name__, url_prefix='/dashboard')

@dashboard_bp.route('/')
@login_required
def index():
    # Get user enrollments
    enrollments = Enrollment.query.filter_by(user_id=current_user.id).all()
    total_courses = len(enrollments)
    completed_courses = len([e for e in enrollments if e.completed])
    in_progress = len([e for e in enrollments if not e.completed])
    
    # Get recent courses
    recent_enrollments = sorted(enrollments, key=lambda x: x.enrolled_at, reverse=True)[:3]
    recent_courses = [e.course for e in recent_enrollments]
    
    # Get popular courses
    popular_courses = Course.query.order_by(Course.total_students.desc()).limit(5).all()
    
    # Get chat activity
    recent_chats = ChatMessage.query.filter_by(user_id=current_user.id).order_by(ChatMessage.created_at.desc()).limit(5).all()
    
    # Calculate average progress
    if enrollments:
        avg_progress = sum([e.progress for e in enrollments]) / len(enrollments)
    else:
        avg_progress = 0
    
    return render_template('dashboard.html',
                          user=current_user,
                          total_courses=total_courses,
                          completed_courses=completed_courses,
                          in_progress=in_progress,
                          avg_progress=avg_progress,
                          recent_courses=recent_courses,
                          popular_courses=popular_courses,
                          recent_chats=recent_chats)
