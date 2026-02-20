from flask import Blueprint, render_template, request, redirect, url_for, flash
from flask_login import login_required, current_user
from models import User, Enrollment, Course
from database import db
import os

profile_bp = Blueprint('profile', __name__, url_prefix='/profile')

@profile_bp.route('/')
@login_required
def view_profile():
    enrollments = Enrollment.query.filter_by(user_id=current_user.id).all()
    courses = [e.course for e in enrollments]
    return render_template('profile.html', user=current_user, enrollments=enrollments, courses=courses)

@profile_bp.route('/edit', methods=['GET', 'POST'])
@login_required
def edit_profile():
    if request.method == 'POST':
        username = request.form.get('username')
        email = request.form.get('email')
        full_name = request.form.get('full_name')
        bio = request.form.get('bio')
        password = request.form.get('password')
        confirm_password = request.form.get('confirm_password')
        
        # Check if username is already taken
        if username != current_user.username:
            existing = User.query.filter_by(username=username).first()
            if existing:
                flash('Username already taken', 'danger')
                return redirect(url_for('profile.edit_profile'))
        
        # Check if email is already taken
        if email != current_user.email:
            existing = User.query.filter_by(email=email).first()
            if existing:
                flash('Email already taken', 'danger')
                return redirect(url_for('profile.edit_profile'))
        
        # Update profile
        try:
            current_user.username = username
            current_user.email = email
            current_user.full_name = full_name
            current_user.bio = bio
            
            # Update password if provided
            if password:
                if password != confirm_password:
                    flash('Passwords do not match', 'danger')
                    return redirect(url_for('profile.edit_profile'))
                current_user.set_password(password)
            
            db.session.commit()
            flash('Profile updated successfully', 'success')
            return redirect(url_for('profile.view_profile'))
        except Exception as e:
            db.session.rollback()
            flash('An error occurred while updating profile', 'danger')
            return redirect(url_for('profile.edit_profile'))
    
    return render_template('edit_profile.html', user=current_user)

@profile_bp.route('/settings')
@login_required
def settings():
    return render_template('settings.html', user=current_user)

@profile_bp.route('/my-courses')
@login_required
def my_courses():
    enrollments = Enrollment.query.filter_by(user_id=current_user.id).all()
    courses = [e.course for e in enrollments]
    
    in_progress = [e for e in enrollments if not e.completed]
    completed = [e for e in enrollments if e.completed]
    
    return render_template('my_courses.html', 
                          in_progress_enrollments=in_progress,
                          completed_enrollments=completed)
