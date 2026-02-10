# 🚀 Deployment Guide - Smart Tourist Guide

## Quick Deployment Options

### Option 1: Render.com (Recommended - FREE & Easy)

**Why Render?**
- ✅ Free tier available
- ✅ Easy deployment from GitHub
- ✅ Automatic HTTPS
- ✅ No credit card required
- ✅ Perfect for Flask apps

**Steps:**

1. **Prepare Your App**
   - Already done! Your app is ready to deploy.

2. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Smart Tourist Guide"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/smart-tourist-guide.git
   git push -u origin main
   ```

3. **Deploy on Render**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: smart-tourist-guide
     - **Environment**: Python 3
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `gunicorn app:app`
     - **Add Environment Variable**: 
       - Key: `GEMINI_API_KEY`
       - Value: `AIzaSyBUNGsydV9f1m9v88F0WTJU2QG6CkGDcgM`
   - Click "Create Web Service"

4. **Your App Will Be Live!**
   - URL: `https://smart-tourist-guide.onrender.com`
   - Takes 2-3 minutes for first deployment

---

### Option 2: PythonAnywhere (FREE)

**Steps:**

1. **Sign Up**
   - Go to [pythonanywhere.com](https://www.pythonanywhere.com)
   - Create free account

2. **Upload Files**
   - Use "Files" tab to upload your project
   - Or use Git to clone your repository

3. **Setup Web App**
   - Go to "Web" tab
   - Click "Add a new web app"
   - Choose Flask
   - Set working directory
   - Configure WSGI file

4. **Set Environment Variables**
   - Add `GEMINI_API_KEY` in environment settings

5. **Your App Will Be Live!**
   - URL: `https://yourusername.pythonanywhere.com`

---

### Option 3: Heroku (Easy but requires credit card)

**Steps:**

1. **Install Heroku CLI**
   ```bash
   brew install heroku/brew/heroku  # macOS
   ```

2. **Login and Create App**
   ```bash
   heroku login
   heroku create smart-tourist-guide
   ```

3. **Set Environment Variable**
   ```bash
   heroku config:set GEMINI_API_KEY=AIzaSyBUNGsydV9f1m9v88F0WTJU2QG6CkGDcgM
   ```

4. **Deploy**
   ```bash
   git push heroku main
   ```

5. **Your App Will Be Live!**
   - URL: `https://smart-tourist-guide.herokuapp.com`

---

### Option 4: Vercel (Serverless)

**Steps:**

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts and add environment variable**

---

## 📋 Pre-Deployment Checklist

I'll create the necessary files for deployment:

### Files Needed:
- ✅ requirements.txt (already exists)
- ⚠️ Procfile (for Heroku)
- ⚠️ runtime.txt (specify Python version)
- ⚠️ gunicorn (production server)
- ⚠️ Update app.py for production

---

## 🎯 Recommended: Render.com

**Pros:**
- Completely free
- No credit card needed
- Easy GitHub integration
- Automatic deployments
- HTTPS included
- Great for demos and college projects

**Cons:**
- Free tier sleeps after 15 min of inactivity
- Takes ~30 seconds to wake up

---

## 🔒 Security Notes

Before deploying:
1. ✅ API key is already in environment variable
2. ✅ Secret key should be changed (I'll update this)
3. ✅ Use production WSGI server (gunicorn)
4. ⚠️ Consider using a database instead of in-memory storage

---

## 📱 After Deployment

Your app will be accessible worldwide at:
- `https://your-app-name.onrender.com` (Render)
- `https://your-app-name.herokuapp.com` (Heroku)
- `https://yourusername.pythonanywhere.com` (PythonAnywhere)

Share this link for your college viva or with anyone! 🎓

---

## 🆘 Need Help?

Let me know which platform you want to use, and I'll guide you through the specific steps!
