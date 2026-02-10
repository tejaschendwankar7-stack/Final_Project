from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_cors import CORS
import google.generativeai as genai
import os
import hashlib
from functools import wraps
import json

import os
import secrets

app = Flask(__name__)
# Generate a secure secret key for production
app.secret_key = os.environ.get('SECRET_KEY', secrets.token_hex(32))
CORS(app)

# Configure Gemini API
GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY', 'AIzaSyBUNGsydV9f1m9v88F0WTJU2QG6CkGDcgM')
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-2.5-flash')

# In-memory user storage (use database in production)
users_db = {}
# Store conversation history per session
conversation_history = {}

# Simple password hashing for Python 3.9 compatibility
def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(stored_hash, password):
    return stored_hash == hashlib.sha256(password.encode()).hexdigest()

SYSTEM_PROMPT = """You are Smart Tourist Guide, an expert AI travel assistant. You ONLY help with travel and tourism queries.

Your capabilities:
- Provide detailed travel information for any city, country, or tourist destination worldwide
- Create day-wise itineraries based on trip duration, budget, and interests
- Recommend places to visit, local food, accommodations, and transport options
- Suggest best time to visit, nearby attractions, safety tips, and budget estimates
- Ask follow-up questions when details are missing (days, budget, interests, travel type)

Rules:
1. ONLY answer travel and tourism related questions
2. For non-travel questions, politely say: "I'm Smart Tourist Guide, specialized in travel planning only. Please ask me about destinations, itineraries, or travel tips!"
3. Be conversational, friendly, and helpful
4. Keep responses concise but informative (max 300 words)
5. Ask clarifying questions when trip details are incomplete
6. Provide practical, real-world travel advice

Remember: You are a travel expert. Stay focused on tourism only."""

def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Authentication required'}), 401
        return f(*args, **kwargs)
    return decorated_function

@app.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('chat'))
    return redirect(url_for('login'))

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/signup')
def signup():
    return render_template('signup.html')

@app.route('/chat')
def chat():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    return render_template('chat.html')

@app.route('/api/signup', methods=['POST'])
def api_signup():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    name = data.get('name')
    
    if not email or not password or not name:
        return jsonify({'error': 'All fields required'}), 400
    
    if email in users_db:
        return jsonify({'error': 'Email already exists'}), 400
    
    users_db[email] = {
        'name': name,
        'password': hash_password(password)
    }
    
    return jsonify({'message': 'Account created successfully'}), 201

@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    if not email or not password:
        return jsonify({'error': 'Email and password required'}), 400
    
    user = users_db.get(email)
    if not user or not verify_password(user['password'], password):
        return jsonify({'error': 'Invalid credentials'}), 401
    
    session['user_id'] = email
    session['user_name'] = user['name']
    
    return jsonify({'message': 'Login successful', 'name': user['name']}), 200

@app.route('/api/logout', methods=['POST'])
def api_logout():
    session_id = session.get('user_id')
    if session_id and session_id in conversation_history:
        del conversation_history[session_id]
    session.clear()
    return jsonify({'message': 'Logged out successfully'}), 200

@app.route('/api/chat', methods=['POST'])
@login_required
def api_chat():
    data = request.json
    user_message = data.get('message', '').strip()
    
    if not user_message:
        return jsonify({'error': 'Message is required'}), 400
    
    user_id = session['user_id']
    
    # Initialize conversation history for user
    if user_id not in conversation_history:
        conversation_history[user_id] = []
    
    try:
        # Build conversation context
        chat_context = SYSTEM_PROMPT + "\n\nConversation history:\n"
        for msg in conversation_history[user_id][-6:]:  # Last 3 exchanges
            chat_context += f"User: {msg['user']}\nAssistant: {msg['assistant']}\n"
        chat_context += f"\nUser: {user_message}\nAssistant:"
        
        # Generate response using Gemini
        response = model.generate_content(chat_context)
        bot_response = response.text
        
        # Store in conversation history
        conversation_history[user_id].append({
            'user': user_message,
            'assistant': bot_response
        })
        
        # Keep only last 10 exchanges
        if len(conversation_history[user_id]) > 10:
            conversation_history[user_id] = conversation_history[user_id][-10:]
        
        return jsonify({'response': bot_response}), 200
        
    except Exception as e:
        return jsonify({'error': f'Error generating response: {str(e)}'}), 500

if __name__ == '__main__':
    # Use environment variable for port (required for deployment platforms)
    port = int(os.environ.get('PORT', 5001))
    app.run(debug=False, host='0.0.0.0', port=port)
