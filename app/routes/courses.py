from flask import Blueprint, render_template, request, redirect, url_for, flash, jsonify
from flask_login import login_required, current_user
from models import Course, Enrollment, Lesson
from database import db

courses_bp = Blueprint('courses', __name__, url_prefix='/courses')

@courses_bp.route('/')
def index():
    page = request.args.get('page', 1, type=int)
    category = request.args.get('category', None)
    
    query = Course.query
    if category:
        query = query.filter_by(category=category)
    
    courses = query.paginate(page=page, per_page=12)
    categories = db.session.query(Course.category).distinct().filter(Course.category != None).all()
    categories = [c[0] for c in categories]
    
    return render_template('courses.html', courses=courses, categories=categories, selected_category=category)

@courses_bp.route('/<int:course_id>')
def view_course(course_id):
    course = Course.query.get_or_404(course_id)
    lessons = Lesson.query.filter_by(course_id=course_id).order_by(Lesson.order).all()
    
    enrolled = False
    enrollment = None
    if current_user.is_authenticated:
        enrollment = Enrollment.query.filter_by(user_id=current_user.id, course_id=course_id).first()
        if enrollment:
            enrolled = True
    
    return render_template('course_detail.html', course=course, lessons=lessons, enrolled=enrolled, enrollment=enrollment)

@courses_bp.route('/<int:course_id>/enroll', methods=['POST'])
@login_required
def enroll(course_id):
    course = Course.query.get_or_404(course_id)
    
    # Check if already enrolled
    existing = Enrollment.query.filter_by(user_id=current_user.id, course_id=course_id).first()
    if existing:
        flash('You are already enrolled in this course', 'warning')
        return redirect(url_for('courses.view_course', course_id=course_id))
    
    # Create enrollment
    enrollment = Enrollment(user_id=current_user.id, course_id=course_id)
    try:
        db.session.add(enrollment)
        course.total_students += 1
        db.session.commit()
        flash(f'Successfully enrolled in {course.title}', 'success')
    except Exception as e:
        db.session.rollback()
        flash('An error occurred while enrolling', 'danger')
    
    return redirect(url_for('courses.view_course', course_id=course_id))

@courses_bp.route('/<int:course_id>/lesson/<int:lesson_id>')
@login_required
def view_lesson(course_id, lesson_id):
    course = Course.query.get_or_404(course_id)
    lesson = Lesson.query.get_or_404(lesson_id)
    
    # Check if user is enrolled
    enrollment = Enrollment.query.filter_by(user_id=current_user.id, course_id=course_id).first()
    if not enrollment:
        flash('You must be enrolled in this course to view lessons', 'warning')
        return redirect(url_for('courses.view_course', course_id=course_id))
    
    lessons = Lesson.query.filter_by(course_id=course_id).order_by(Lesson.order).all()
    
    return render_template('lesson.html', course=course, lesson=lesson, lessons=lessons, enrollment=enrollment)

@courses_bp.route('/<int:course_id>/lesson/<int:lesson_id>/complete', methods=['POST'])
@login_required
def complete_lesson(course_id, lesson_id):
    enrollment = Enrollment.query.filter_by(user_id=current_user.id, course_id=course_id).first()
    
    if not enrollment:
        return jsonify({'success': False, 'message': 'Not enrolled'}), 403
    
    # Update progress (simplified)
    lessons_total = Lesson.query.filter_by(course_id=course_id).count()
    if lessons_total > 0:
        enrollment.progress += (100 / lessons_total)
        if enrollment.progress >= 100:
            enrollment.progress = 100
            enrollment.completed = True
    
    try:
        db.session.commit()
        return jsonify({'success': True, 'progress': enrollment.progress})
    except:
        db.session.rollback()
        return jsonify({'success': False}), 400
