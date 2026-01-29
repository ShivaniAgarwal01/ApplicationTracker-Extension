# 🚀 Job Application Tracker - Complete Setup Guide

## Project Overview

A full-stack application with 3 components:
1. **Chrome Extension** - Auto-detects jobs, saves with one click
2. **Node.js Backend** - Express API with PostgreSQL
3. **React Dashboard** - View analytics, manage applications

---

## 🔧 Backend Setup

### Prerequisites
- Node.js & npm installed
- PostgreSQL running locally

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Create PostgreSQL Database
```sql
CREATE DATABASE applytrack;
```

### Step 3: Configure Environment
Edit `backend/.env`:
```
PORT=5000
DB_NAME=applytrack
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
JWT_SECRET=supersecretkey123
```

### Step 4: Start Backend
```bash
npm run dev
```

✅ Server should run on `http://localhost:5000`

---

## 🎨 Frontend Dashboard Setup

### Prerequisites
- Node.js & npm installed
- Backend running on port 5000

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

✅ Dashboard opens on `http://localhost:3000`

### Login with test credentials (or create new account):
- Email: test@example.com
- Password: password123

---

## 🔌 Chrome Extension Setup

### Step 1: Open Extension Manager
1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable **Developer mode** (top-right)

### Step 2: Load Extension
1. Click **"Load unpacked"**
2. Select the `Extension` folder
3. Extension appears in toolbar

### Step 3: Configure Backend URL (Optional)
1. Click extension icon → **Options**
2. Enter backend URL: `http://localhost:5000`
3. Click Save

---

## 🎯 How to Use

### First Time Setup
1. **Click extension icon** in Chrome toolbar
2. **Sign up** / Login
3. Navigate to a job posting (LinkedIn, Indeed, etc.)
4. **Extension auto-detects** job info
5. Click **"Save Application"**
6. ✅ Job appears in Dashboard

### Dashboard Features
- **Dashboard Tab**: View analytics & charts
- **Applications Tab**: View/edit all saved jobs
- **Update Status**: Track application progress
- **Follow-up Dates**: Set reminders for follow-ups

---

## 📊 Project Structure

```
ApplicationTracker/
├── Backend/
│   ├── src/
│   │   ├── config/db.js           # Database connection
│   │   ├── models/
│   │   │   ├── User.js            # User schema
│   │   │   └── Application.js     # Application schema
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── application.controller.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── application.routes.js
│   │   ├── middleware/auth.middleware.js
│   │   ├── app.js                 # Express app
│   │   └── server.js              # Server entry point
│   ├── .env                       # Environment variables
│   ├── package.json
│   └── README.md
│
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Auth.js            # Login/Signup
│   │   │   ├── Dashboard.js       # Analytics
│   │   │   └── Applications.js    # Application list
│   │   ├── styles/                # CSS files
│   │   ├── App.js                 # Main component
│   │   └── index.js               # React entry point
│   ├── public/index.html
│   ├── package.json
│   └── README.md
│
├── Extension/
│   ├── manifest.json              # Extension config
│   ├── popup.html                 # Popup UI
│   ├── popup.js                   # Popup logic
│   ├── content-script.js          # Job detection
│   ├── background.js              # Background worker
│   ├── options.html               # Settings
│   └── README.md
│
└── README.md (this file)
```

---

## 🔌 API Endpoints

### Authentication
```
POST /api/auth/signup
POST /api/auth/login
```

### Applications (Protected)
```
GET    /api/applications              # Get all
POST   /api/applications              # Create
PATCH  /api/applications/:id          # Update
DELETE /api/applications/:id          # Delete
GET    /api/applications/dashboard/stats  # Analytics
```

---

## 📝 Example Workflow

### 1. Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

### 2. Get Applications
```bash
curl -X GET http://localhost:5000/api/applications \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Save New Application
```bash
curl -X POST http://localhost:5000/api/applications \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "company": "Google",
    "position": "Software Engineer",
    "location": "Mountain View, CA",
    "jobUrl": "https://...",
    "source": "LinkedIn"
  }'
```

---

## 🎨 Features Implemented

### Backend
✅ User authentication with JWT
✅ PostgreSQL database with Sequelize ORM
✅ CRUD operations for applications
✅ Dashboard analytics (status, monthly trends, top companies)
✅ Password hashing with bcryptjs
✅ Protected API routes

### Frontend
✅ React dashboard with auth
✅ Charts using Recharts (pie, line, bar)
✅ Applications management table
✅ Edit/Delete functionality
✅ Responsive design
✅ Real-time stats

### Extension
✅ Auto-detect job info (LinkedIn, Indeed)
✅ Popup UI for quick save
✅ Chrome storage for auth tokens
✅ Content script for page detection
✅ One-click application save
✅ Settings page

---

## 🐛 Troubleshooting

### Backend won't start
- ✅ Check PostgreSQL is running
- ✅ Verify `.env` file exists
- ✅ Run `npm install`

### Frontend connection errors
- ✅ Backend must be running on port 5000
- ✅ Check CORS is enabled
- ✅ Browser console for error details

### Extension not detecting jobs
- ✅ Reload extension (chrome://extensions)
- ✅ Check content-script.js for site-specific selectors
- ✅ Test on LinkedIn/Indeed

---

## 📚 Next Steps

1. **Deploy Backend**
   - Heroku, AWS, or DigitalOcean
   - Configure PostgreSQL cloud database
   - Update extension with production URL

2. **Improve Job Detection**
   - Add more site support (GitHub Jobs, Glassdoor, etc.)
   - Use ML for better extraction

3. **Add Notifications**
   - Email reminders for follow-ups
   - Browser notifications

4. **Analytics**
   - Interview success rate
   - Application response time
   - Company rankings

---

## 📞 Support

For issues or questions, check the README files in each folder:
- `Backend/README.md`
- `Frontend/README.md`
- `Extension/README.md`

Happy job hunting! 🎯
