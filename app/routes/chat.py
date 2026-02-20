from flask import Blueprint, render_template, request, jsonify
from flask_login import login_required, current_user
from models import ChatMessage
from database import db
import random

chat_bp = Blueprint('chat', __name__, url_prefix='/chat')

# Basic AI Response System (Knowledge Base)
KNOWLEDGE_BASE = {
    'python': [
        'Python is a high-level programming language known for its simplicity and readability.',
        'Python uses indentation to define code blocks instead of curly braces.',
        'The most popular Python frameworks are Django and Flask.',
        'Python is widely used in data science, web development, and automation.',
        'pip is the package manager for Python.'
    ],
    'javascript': [
        'JavaScript is a programming language commonly used for web development.',
        'JavaScript runs on the client side in web browsers.',
        'Node.js allows JavaScript to run on the server side.',
        'Popular JavaScript frameworks include React, Vue, and Angular.',
        'JavaScript supports both functional and object-oriented programming paradigms.'
    ],
    'web development': [
        'Web development involves creating websites and web applications.',
        'The main technologies in web development are HTML, CSS, and JavaScript.',
        'Backend development uses languages like Python, JavaScript (Node.js), Java, etc.',
        'Frontend frameworks help build responsive and interactive user interfaces.',
        'REST APIs are commonly used for communication between frontend and backend.'
    ],
    'machine learning': [
        'Machine learning is a subset of artificial intelligence.',
        'Popular ML libraries include scikit-learn, TensorFlow, and PyTorch.',
        'Supervised learning uses labeled data to train models.',
        'Unsupervised learning finds patterns in unlabeled data.',
        'Deep learning uses neural networks with multiple layers.'
    ],
    'databases': [
        'Databases store and manage data efficiently.',
        'SQL is used to query relational databases.',
        'NoSQL databases like MongoDB are flexible and scalable.',
        'Database indexing improves query performance.',
        'Database normalization reduces data redundancy.'
    ],
    'git': [
        'Git is a version control system for tracking code changes.',
        'GitHub is a platform for hosting and collaborating on Git repositories.',
        'Commits record snapshots of your code.',
        'Branches allow parallel development of features.',
        'Pull requests are used to review and merge code changes.'
    ]
}

# Greeting responses
GREETINGS = [
    'Hello! How can I help you today?',
    'Hi there! What would you like to learn about?',
    'Welcome! Feel free to ask me any questions.',
    'Hey! I\'m here to help you learn.',
    'Hello! What topic interests you?'
]

# Generic responses for unknown topics
GENERIC_RESPONSES = [
    'That\'s a great question! You can find more information about this topic in our course materials.',
    'Interesting! I recommend exploring our courses to learn more about this subject.',
    'I don\'t have specific information about that, but our courses cover many related topics.',
    'Good question! Check out our relevant courses for more detailed information.',
    'That\'s a complex topic! Our courses provide comprehensive coverage of it.'
]

def get_ai_response(user_message):
    """Generate a basic AI response based on keywords"""
    message_lower = user_message.lower()
    
    # Check for greetings
    greeting_words = ['hi', 'hello', 'hey', 'greetings', 'howdy']
    if any(word in message_lower for word in greeting_words):
        return random.choice(GREETINGS)
    
    # Check for topic keywords
    for topic, responses in KNOWLEDGE_BASE.items():
        if topic in message_lower:
            return random.choice(responses)
    
    # Check for question words
    if any(word in message_lower for word in ['what', 'how', 'why', 'where', 'when']):
        return random.choice(GENERIC_RESPONSES)
    
    # Default response
    return "That's an interesting point! Feel free to ask me more specific questions about programming, web development, or any of our courses."

@chat_bp.route('/')
@login_required
def index():
    messages = ChatMessage.query.filter_by(user_id=current_user.id).order_by(ChatMessage.created_at).all()
    return render_template('chat.html', messages=messages)

@chat_bp.route('/send', methods=['POST'])
@login_required
def send_message():
    data = request.get_json()
    user_message = data.get('message')
    topic = data.get('topic', 'general')
    
    if not user_message:
        return jsonify({'success': False, 'message': 'Empty message'}), 400
    
    # Get AI response
    ai_response = get_ai_response(user_message)
    
    # Save to database
    chat_msg = ChatMessage(
        user_id=current_user.id,
        message=user_message,
        response=ai_response,
        topic=topic
    )
    
    try:
        db.session.add(chat_msg)
        db.session.commit()
        return jsonify({
            'success': True,
            'user_message': user_message,
            'ai_response': ai_response,
            'timestamp': chat_msg.created_at.strftime('%Y-%m-%d %H:%M:%S')
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': 'Error saving message'}), 500

@chat_bp.route('/history')
@login_required
def get_history():
    topic = request.args.get('topic', None)
    
    query = ChatMessage.query.filter_by(user_id=current_user.id)
    if topic and topic != 'all':
        query = query.filter_by(topic=topic)
    
    messages = query.order_by(ChatMessage.created_at).all()
    
    return jsonify({
        'success': True,
        'messages': [{
            'id': msg.id,
            'message': msg.message,
            'response': msg.response,
            'topic': msg.topic,
            'timestamp': msg.created_at.strftime('%Y-%m-%d %H:%M:%S')
        } for msg in messages]
    })

@chat_bp.route('/clear', methods=['POST'])
@login_required
def clear_history():
    try:
        ChatMessage.query.filter_by(user_id=current_user.id).delete()
        db.session.commit()
        return jsonify({'success': True, 'message': 'Chat history cleared'})
    except:
        db.session.rollback()
        return jsonify({'success': False}), 500
