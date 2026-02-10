const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const voiceBtn = document.getElementById('voiceBtn');
const darkModeToggle = document.getElementById('darkModeToggle');
const logoutBtn = document.getElementById('logoutBtn');
const toggleHistoryBtn = document.getElementById('toggleHistoryBtn');
const historySidebar = document.getElementById('historySidebar');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

let isRecording = false;
let recognition = null;
let speechSynthesis = window.speechSynthesis;
let chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');

// Initialize Speech Recognition
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    
    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        messageInput.value = transcript;
        isRecording = false;
        voiceBtn.classList.remove('recording');
    };
    
    recognition.onerror = () => {
        isRecording = false;
        voiceBtn.classList.remove('recording');
    };
    
    recognition.onend = () => {
        isRecording = false;
        voiceBtn.classList.remove('recording');
    };
}

// Dark Mode Toggle
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
});

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Voice Input
voiceBtn.addEventListener('click', () => {
    if (!recognition) {
        alert('Speech recognition not supported in your browser');
        return;
    }
    
    if (isRecording) {
        recognition.stop();
        isRecording = false;
        voiceBtn.classList.remove('recording');
    } else {
        recognition.start();
        isRecording = true;
        voiceBtn.classList.add('recording');
    }
});

// Text to Speech
function speak(text) {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Get female voice
    const voices = speechSynthesis.getVoices();
    const femaleVoice = voices.find(voice => 
        voice.name.includes('Female') || 
        voice.name.includes('Samantha') ||
        voice.name.includes('Victoria') ||
        voice.name.includes('Google UK English Female')
    ) || voices.find(voice => voice.lang.startsWith('en'));
    
    if (femaleVoice) {
        utterance.voice = femaleVoice;
    }
    
    speechSynthesis.speak(utterance);
}

// Load voices
speechSynthesis.onvoiceschanged = () => {
    speechSynthesis.getVoices();
};

// Toggle History Sidebar
toggleHistoryBtn.addEventListener('click', () => {
    historySidebar.classList.toggle('hidden');
});

// Clear History
clearHistoryBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all chat history?')) {
        chatHistory = [];
        localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
        renderHistory();
    }
});

// Render History
function renderHistory() {
    if (chatHistory.length === 0) {
        historyList.innerHTML = `
            <div class="history-empty">
                <p>No chat history yet</p>
                <p class="history-hint">Your conversations will appear here</p>
            </div>
        `;
        return;
    }
    
    historyList.innerHTML = chatHistory.map((item, index) => `
        <div class="history-item" onclick="loadHistoryItem(${index})">
            <div class="history-item-header">
                <span class="history-time">${item.time}</span>
            </div>
            <div class="history-query">🗣️ ${escapeHtml(item.query)}</div>
            <div class="history-response">🤖 ${escapeHtml(item.response)}</div>
        </div>
    `).reverse().join('');
}

// Load History Item
window.loadHistoryItem = function(index) {
    const item = chatHistory[chatHistory.length - 1 - index];
    messageInput.value = item.query;
    messageInput.focus();
}

// Add to History
function addToHistory(query, response) {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    chatHistory.push({
        query: query,
        response: response,
        time: time,
        timestamp: now.getTime()
    });
    
    // Keep only last 50 items
    if (chatHistory.length > 50) {
        chatHistory = chatHistory.slice(-50);
    }
    
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    renderHistory();
}

// Initialize history on load
renderHistory();

// Send Message
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;
    
    // Remove welcome message
    const welcomeMsg = document.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }
    
    // Add user message
    addMessage(message, 'user');
    messageInput.value = '';
    messageInput.style.height = 'auto';
    
    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });
        
        typingDiv.remove();
        
        if (response.ok) {
            const data = await response.json();
            addMessage(data.response, 'bot');
            addToHistory(message, data.response);
            speak(data.response);
        } else if (response.status === 401) {
            window.location.href = '/login';
        } else {
            const data = await response.json();
            addMessage(data.error || 'Sorry, something went wrong.', 'bot');
        }
    } catch (error) {
        typingDiv.remove();
        addMessage('Network error. Please check your connection.', 'bot');
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `<div class="message-content">${escapeHtml(text)}</div>`;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/\n/g, '<br>');
}

// Event Listeners
sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = messageInput.scrollHeight + 'px';
});

// Suggestion chips
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('suggestion-chip')) {
        messageInput.value = e.target.textContent;
        sendMessage();
    }
});

// Logout
logoutBtn.addEventListener('click', async () => {
    try {
        await fetch('/api/logout', { method: 'POST' });
        window.location.href = '/login';
    } catch (error) {
        window.location.href = '/login';
    }
});
