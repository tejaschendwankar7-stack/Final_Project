#!/bin/bash

echo "🚀 Smart Tourist Guide - Deployment Helper"
echo "=========================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - Smart Tourist Guide"
    git branch -M main
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

echo ""
echo "Choose deployment platform:"
echo "1. Render.com (Recommended - FREE)"
echo "2. Heroku"
echo "3. PythonAnywhere"
echo "4. Just push to GitHub"
echo ""
read -p "Enter choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "📋 Render.com Deployment Steps:"
        echo "1. Go to https://render.com and sign up"
        echo "2. Click 'New +' → 'Web Service'"
        echo "3. Connect your GitHub repository"
        echo "4. Use these settings:"
        echo "   - Build Command: pip install -r requirements.txt"
        echo "   - Start Command: gunicorn app:app"
        echo "   - Add Environment Variable:"
        echo "     GEMINI_API_KEY = AIzaSyBUNGsydV9f1m9v88F0WTJU2QG6CkGDcgM"
        echo ""
        echo "First, let's push to GitHub..."
        read -p "Enter your GitHub repository URL: " repo_url
        git remote add origin $repo_url 2>/dev/null || git remote set-url origin $repo_url
        git push -u origin main
        echo ""
        echo "✅ Code pushed to GitHub!"
        echo "Now go to Render.com and connect your repository"
        ;;
    2)
        echo ""
        echo "📋 Heroku Deployment:"
        if ! command -v heroku &> /dev/null; then
            echo "❌ Heroku CLI not installed"
            echo "Install it: brew install heroku/brew/heroku"
            exit 1
        fi
        heroku login
        heroku create smart-tourist-guide-$(date +%s)
        heroku config:set GEMINI_API_KEY=AIzaSyBUNGsydV9f1m9v88F0WTJU2QG6CkGDcgM
        git push heroku main
        heroku open
        echo "✅ Deployed to Heroku!"
        ;;
    3)
        echo ""
        echo "📋 PythonAnywhere Deployment Steps:"
        echo "1. Go to https://www.pythonanywhere.com and sign up"
        echo "2. Go to 'Files' tab and upload your project"
        echo "3. Or use 'Consoles' → 'Bash' and clone from GitHub:"
        echo "   git clone YOUR_REPO_URL"
        echo "4. Go to 'Web' tab → 'Add a new web app'"
        echo "5. Choose Flask and configure paths"
        echo "6. Add GEMINI_API_KEY in environment variables"
        echo ""
        read -p "Press Enter to continue..."
        ;;
    4)
        echo ""
        read -p "Enter your GitHub repository URL: " repo_url
        git remote add origin $repo_url 2>/dev/null || git remote set-url origin $repo_url
        git push -u origin main
        echo "✅ Code pushed to GitHub!"
        ;;
    *)
        echo "Invalid choice"
        exit 1
        ;;
esac

echo ""
echo "🎉 Deployment process initiated!"
echo "Your Smart Tourist Guide will be live soon!"
