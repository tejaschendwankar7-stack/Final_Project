# Quick Setup Guide - Smart Tourist Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key (starts with `AIza...`)

### Step 2: Set Your API Key

**Mac/Linux:**
```bash
export GEMINI_API_KEY="paste-your-key-here"
```

**Windows (Command Prompt):**
```cmd
set GEMINI_API_KEY=paste-your-key-here
```

**Windows (PowerShell):**
```powershell
$env:GEMINI_API_KEY="paste-your-key-here"
```

### Step 3: Run the Application

**Mac/Linux:**
```bash
./run.sh
```

**Windows:**
```bash
pip install -r requirements.txt
python app.py
```

Then open: **http://localhost:5000**

---

## 📱 How to Use

### 1. Create Account
- Click "Sign Up"
- Enter name, email, password
- Click "Create Account"

### 2. Login
- Enter your email and password
- Click "Sign In"

### 3. Start Chatting
- **Type**: Enter your travel question and press Enter
- **Voice**: Click 🎤 microphone, speak your question
- **Listen**: Bot responses are automatically spoken aloud

### 4. Example Questions
- "Plan a 5-day trip to Paris"
- "Best time to visit Japan"
- "Budget travel tips for Thailand"
- "Top attractions in Rome"

---

## 🎯 For College Viva Demo

### Demo Flow (5 minutes)

1. **Show Login System** (30 sec)
   - Create account → Login → Show protected route

2. **Text Chat Demo** (1 min)
   - Ask: "Plan a 3-day trip to Dubai"
   - Show detailed itinerary response

3. **Voice Demo** (1 min)
   - Click microphone
   - Say: "What are the best foods in Italy?"
   - Show voice transcription + spoken response

4. **Context Memory** (1 min)
   - Ask: "What's the budget for this trip?"
   - Show it remembers previous conversation

5. **Domain Restriction** (30 sec)
   - Ask: "What is Python programming?"
   - Show polite rejection

6. **UI Features** (1 min)
   - Toggle dark mode
   - Show responsive design (resize window)
   - Show typing animation

### Key Points to Mention

✅ **Backend**: Flask REST API with session-based auth
✅ **AI**: Google Gemini Pro for intelligent responses
✅ **Security**: Password hashing, protected routes
✅ **Voice**: Web Speech API + Text-to-Speech
✅ **UI**: Modern Gemini-style design with animations
✅ **Context**: Maintains conversation history per user
✅ **Domain-Specific**: Travel-only, rejects other topics

---

## 🔧 Troubleshooting

### "Module not found" error
```bash
pip install -r requirements.txt
```

### Voice not working
- Use Chrome or Edge browser
- Allow microphone permissions
- Use HTTPS or localhost

### API errors
- Check your Gemini API key is correct
- Verify internet connection
- Check API quota at Google AI Studio

### Can't login after signup
- Clear browser cookies
- Try different email
- Check browser console for errors

---

## 📂 Project Structure

```
smart-tourist-guide/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── templates/          # HTML pages
│   ├── login.html
│   ├── signup.html
│   └── chat.html
├── static/
│   ├── css/           # Stylesheets
│   └── js/            # JavaScript logic
└── README.md          # Full documentation
```

---

## 🎓 Technical Stack

- **Backend**: Python Flask
- **AI**: Google Gemini Pro API
- **Frontend**: HTML5, CSS3, JavaScript
- **Voice**: Web Speech API, SpeechSynthesis API
- **Auth**: Werkzeug password hashing, Flask sessions
- **Design**: Gemini-inspired modern UI with dark mode

---

## ⚡ Quick Commands

```bash
# Install dependencies
pip install -r requirements.txt

# Run application
python app.py

# Run with script (Mac/Linux)
./run.sh

# Set API key (Mac/Linux)
export GEMINI_API_KEY="your-key"

# Set API key (Windows)
set GEMINI_API_KEY=your-key
```

---

## 🌟 Features Checklist

- ✅ Voice input (speech-to-text)
- ✅ Voice output (text-to-speech with female voice)
- ✅ Login/Signup with secure authentication
- ✅ Protected routes (chat requires login)
- ✅ Google Gemini API integration
- ✅ Travel-only domain restriction
- ✅ Conversation context memory
- ✅ Day-wise itinerary generation
- ✅ Budget estimation
- ✅ Dark mode toggle
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Typing indicator
- ✅ Modern Gemini-style UI

---

## 📞 Support

If you encounter issues:
1. Check the Troubleshooting section above
2. Verify all dependencies are installed
3. Ensure API key is set correctly
4. Check browser console for errors

Good luck with your viva! 🎓
