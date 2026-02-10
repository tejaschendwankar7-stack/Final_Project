# Smart Tourist Guide - AI Voice-Enabled Travel Assistant

A real-world, domain-specific AI travel assistant with voice interaction, built with Flask and Google Gemini API.

## Features

✅ **Voice-Enabled Chat**: Speak your queries and hear responses in natural female voice
✅ **Intelligent Travel Planning**: Day-wise itineraries, budget estimates, recommendations
✅ **Secure Authentication**: Login/Signup with password hashing and session management
✅ **Modern Gemini-Style UI**: Dark mode, smooth animations, responsive design
✅ **Context-Aware Conversations**: Maintains conversation history per user session
✅ **Travel-Only Focus**: Politely redirects non-travel queries
✅ **Global Coverage**: Handles any city, country, or tourist destination worldwide

## Installation & Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Get Google Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the API key

### 3. Configure API Key

**Option A: Environment Variable (Recommended)**
```bash
export GEMINI_API_KEY="your-api-key-here"
```

**Option B: Edit app.py**
Replace `YOUR_GEMINI_API_KEY_HERE` in line 14 of `app.py` with your actual API key.

### 4. Run the Application

```bash
python app.py
```

The application will start at `http://localhost:5000`

## Usage

### First Time Setup

1. Open `http://localhost:5000` in your browser
2. Click "Sign Up" to create an account
3. Fill in your name, email, and password (min 6 characters)
4. After signup, login with your credentials

### Using the Chatbot

1. **Text Input**: Type your travel query and press Enter or click Send
2. **Voice Input**: Click the microphone button, speak your query, and it will be transcribed
3. **Voice Output**: All bot responses are automatically spoken in a natural female voice
4. **Dark Mode**: Toggle dark mode using the moon icon in the header
5. **Suggestions**: Click any suggestion chip to quickly ask common questions

### Example Queries

- "Plan a 5-day trip to Paris with a budget of $2000"
- "Best time to visit Japan for cherry blossoms"
- "Top 10 attractions in Rome"
- "Budget travel tips for Thailand"
- "What are the must-try foods in Italy?"
- "Safe areas to stay in Bangkok"
- "Day-wise itinerary for Bali honeymoon"

## Project Structure

```
smart-tourist-guide/
├── app.py                 # Flask backend with API endpoints
├── requirements.txt       # Python dependencies
├── templates/
│   ├── login.html        # Login page
│   ├── signup.html       # Signup page
│   └── chat.html         # Main chat interface
├── static/
│   ├── css/
│   │   ├── auth.css      # Authentication pages styling
│   │   └── chat.css      # Chat interface styling
│   └── js/
│       ├── auth.js       # Login/Signup logic
│       └── chat.js       # Chat, voice, and TTS logic
└── README.md
```

## API Endpoints

- `POST /api/signup` - Create new user account
- `POST /api/login` - Authenticate user
- `POST /api/logout` - End user session
- `POST /api/chat` - Send message and get AI response (requires authentication)

## Features Breakdown

### Authentication System
- Password hashing using Werkzeug
- Session-based authentication
- Protected routes (chat only accessible after login)
- In-memory user storage (use database in production)

### AI Integration
- Google Gemini Pro model for intelligent responses
- Custom system prompt for travel-only focus
- Conversation context maintenance (last 10 exchanges)
- Follow-up question handling

### Voice Features
- **Speech Recognition**: Web Speech API for voice input
- **Text-to-Speech**: Natural female voice for all responses
- **Browser Support**: Works in Chrome, Edge, Safari

### UI/UX
- Gemini-inspired modern design
- Dark mode with smooth transitions
- Typing indicator animation
- Message animations (slide-in, fade)
- Responsive layout for mobile/tablet/desktop
- Suggestion chips for quick queries

## Browser Compatibility

- **Voice Input**: Chrome, Edge, Safari (latest versions)
- **Voice Output**: All modern browsers
- **UI**: All modern browsers

## Production Deployment

For production use, consider:

1. **Database**: Replace in-memory storage with PostgreSQL/MySQL
2. **Security**: 
   - Change `app.secret_key` to a strong random value
   - Use environment variables for all secrets
   - Enable HTTPS
   - Add rate limiting
3. **API Key**: Store in environment variables, never commit to git
4. **Session Storage**: Use Redis or database-backed sessions
5. **Error Handling**: Add comprehensive error logging
6. **CORS**: Configure CORS for your specific domain

## Troubleshooting

### Voice Input Not Working
- Ensure you're using HTTPS or localhost
- Grant microphone permissions in browser
- Use Chrome/Edge for best compatibility

### API Errors
- Verify your Gemini API key is valid
- Check API quota limits
- Ensure internet connection is stable

### Login Issues
- Clear browser cookies/cache
- Check browser console for errors
- Verify Flask session is working

## Demo Tips for College Viva

1. **Show Authentication**: Demonstrate signup → login → protected route
2. **Voice Demo**: Use microphone to ask "Plan a trip to Paris"
3. **Context Demo**: Ask follow-up questions to show conversation memory
4. **Non-Travel Query**: Ask "What is Python?" to show domain restriction
5. **Dark Mode**: Toggle to show UI polish
6. **Mobile View**: Resize browser to show responsive design

## License

MIT License - Free for educational and commercial use

## Credits

Built with Flask, Google Gemini API, and modern web technologies.
