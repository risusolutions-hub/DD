from flask import Blueprint, render_template, request, jsonify, flash, redirect, url_for
from flask_login import login_required, current_user
from database import db
from models import User, Course, Enrollment, Achievement, Certificate, Review
from datetime import datetime, timedelta
import random

advanced_bp = Blueprint('advanced', __name__, url_prefix='/advanced')


@advanced_bp.route('/leaderboard')
def leaderboard():
    """Display global leaderboard by XP"""
    page = request.args.get('page', 1, type=int)
    users = User.query.order_by(User.experience_points.desc()).paginate(page=page, per_page=20)
    
    # Get user rank
    user_rank = None
    if current_user.is_authenticated:
        user_rank = db.session.query(User).filter(User.experience_points > current_user.experience_points).count() + 1
    
    return render_template('advanced/leaderboard.html', users=users, user_rank=user_rank)


@advanced_bp.route('/achievements')
@login_required
def my_achievements():
    """View user's achievements"""
    achievements = Achievement.query.filter_by(user_id=current_user.id).order_by(Achievement.earned_at.desc()).all()
    
    # Available achievements (system-defined)
    available_achievements = {
        'first_enrollment': {'name': 'First Step', 'description': 'Enroll in your first course', 'icon': '🎓'},
        'course_completed': {'name': 'Course Master', 'description': 'Complete a course', 'icon': '✅'},
        'five_courses': {'name': 'Learning Enthusiast', 'description': 'Complete 5 courses', 'icon': '🚀'},
        'streak_7': {'name': 'Week Warrior', 'description': 'Maintain 7-day learning streak', 'icon': '🔥'},
        'xp_1000': {'name': 'XP Collector', 'description': 'Earn 1000 experience points', 'icon': '⭐'},
        'reviewer': {'name': 'Critic', 'description': 'Write a review for a course', 'icon': '✍️'},
        'level_5': {'name': 'Level 5 Reached', 'description': 'Reach level 5', 'icon': '👑'},
    }
    
    earned_badges = {a.name for a in achievements}
    
    return render_template('advanced/achievements.html', 
                         achievements=achievements, 
                         available_achievements=available_achievements,
                         earned_badges=earned_badges)


@advanced_bp.route('/certificates')
@login_required
def my_certificates():
    """View user's certificates"""
    certificates = Certificate.query.filter_by(user_id=current_user.id).order_by(Certificate.issued_at.desc()).all()
    return render_template('advanced/certificates.html', certificates=certificates)


@advanced_bp.route('/certificates/<code>')
def view_certificate(code):
    """View certificate details"""
    certificate = Certificate.query.filter_by(certificate_code=code).first_or_404()
    user = User.query.get(certificate.user_id)
    return render_template('advanced/certificate_view.html', certificate=certificate, user=user)


@advanced_bp.route('/recommendations')
@login_required
def recommendations():
    """Get personalized course recommendations"""
    # Get user's enrolled courses
    enrolled_course_ids = db.session.query(Enrollment.course_id).filter_by(user_id=current_user.id).all()
    enrolled_course_ids = [c[0] for c in enrolled_course_ids]
    
    # Get categories from enrolled courses
    categories = db.session.query(Course.category).filter(Course.id.in_(enrolled_course_ids)).distinct().all()
    categories = [c[0] for c in categories if c[0]]
    0
    # Recommend courses from same categories that user hasn't enrolled in
    recommended = Course.query.filter(
        Course.category.in_(categories),
        ~Course.id.in_(enrolled_course_ids)
    ).limit(8).all()
    
    # If not enough recommendations, add trending courses
    if len(recommended) < 8:
        trending = Course.query.filter(
            ~Course.id.in_(enrolled_course_ids),
            Course.is_trending == True
        ).limit(8 - len(recommended)).all()
        recommended.extend(trending)
    
    return render_template('advanced/recommendations.html', recommended=recommended)


@advanced_bp.route('/course/<int:course_id>/reviews')
def course_reviews(course_id):
    """View all reviews for a course"""
    course = Course.query.get_or_404(course_id)
    reviews = Review.query.filter_by(course_id=course_id).order_by(Review.created_at.desc()).all()
    
    user_review = None
    if current_user.is_authenticated:
        user_review = Review.query.filter_by(user_id=current_user.id, course_id=course_id).first()
    
    return render_template('advanced/reviews.html', course=course, reviews=reviews, user_review=user_review)


@advanced_bp.route('/course/<int:course_id>/review', methods=['POST'])
@login_required
def add_review(course_id):
    """Add or update review for a course"""
    course = Course.query.get_or_404(course_id)
    
    # Check if enrolled
    enrollment = Enrollment.query.filter_by(user_id=current_user.id, course_id=course_id).first()
    if not enrollment:
        flash('You must be enrolled in this course to review it.', 'danger')
        return redirect(url_for('courses.view_course', course_id=course_id))
    
    rating = request.form.get('rating', type=int)
    comment = request.form.get('comment', '')
    
    if not rating or rating < 1 or rating > 5:
        flash('Invalid rating. Please select 1-5 stars.', 'danger')
        return redirect(url_for('advanced.course_reviews', course_id=course_id))
    
    # Update or create review
    review = Review.query.filter_by(user_id=current_user.id, course_id=course_id).first()
    if review:
        review.rating = rating
        review.comment = comment
        review.created_at = datetime.utcnow()
        flash('Review updated successfully!', 'success')
    else:
        review = Review(user_id=current_user.id, course_id=course_id, rating=rating, comment=comment)
        db.session.add(review)
        # Award achievement for first review
        if not Achievement.query.filter_by(user_id=current_user.id, name='Critic').first():
            achievement = Achievement(user_id=current_user.id, name='Critic', 
                                    description='Write a review for a course', icon='✍️', points=100)
            db.session.add(achievement)
            current_user.add_experience_points(100)
        flash('Review added successfully!', 'success')
    
    db.session.commit()
    return redirect(url_for('advanced.course_reviews', course_id=course_id))


@advanced_bp.route('/api/stats')
@login_required
def api_stats():
    """Get user statistics for dashboard"""
    total_courses = Enrollment.query.filter_by(user_id=current_user.id).count()
    completed_courses = Enrollment.query.filter_by(user_id=current_user.id, completed=True).count()
    in_progress = total_courses - completed_courses
    
    avg_progress = db.session.query(db.func.avg(Enrollment.progress)).filter(
        Enrollment.user_id == current_user.id
    ).scalar() or 0
    
    total_achievements = Achievement.query.filter_by(user_id=current_user.id).count()
    
    return jsonify({
        'total_courses': total_courses,
        'completed_courses': completed_courses,
        'in_progress': in_progress,
        'avg_progress': round(avg_progress, 2),
        'xp': current_user.experience_points,
        'level': current_user.level,
        'achievements': total_achievements
    })


@advanced_bp.route('/api/search')
def api_search():
    """Search courses with advanced filters"""
    query = request.args.get('q', '').strip()
    category = request.args.get('category', '').strip()
    level = request.args.get('level', '').strip()
    min_rating = request.args.get('min_rating', 0, type=float)
    
    courses = Course.query
    
    if query:
        courses = courses.filter(
            (Course.title.ilike(f'%{query}%')) | 
            (Course.description.ilike(f'%{query}%'))
        )
    
    if category and category != 'all':
        courses = courses.filter_by(category=category)
    
    if level and level != 'all':
        courses = courses.filter_by(level=level)
    
    courses = courses.filter(Course.rating >= min_rating)
    
    results = courses.limit(20).all()
    
    return jsonify({
        'count': len(results),
        'courses': [{
            'id': c.id,
            'title': c.title,
            'category': c.category,
            'level': c.level,
            'rating': c.rating,
            'price': c.price
        } for c in results]
    })


@advanced_bp.route('/api/trending')
def api_trending():
    """Get trending courses"""
    trending = Course.query.filter_by(is_trending=True).order_by(
        Course.total_students.desc()
    ).limit(10).all()
    
    return jsonify({
        'courses': [{
            'id': c.id,
            'title': c.title,
            'category': c.category,
            'students': c.total_students,
            'rating': c.rating
        } for c in trending]
    })
