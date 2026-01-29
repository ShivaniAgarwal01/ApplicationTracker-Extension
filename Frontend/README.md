# Job Application Tracker - Frontend Dashboard

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

Server runs on `http://localhost:3000`

## Features

✅ **Authentication**
- Login / Signup
- JWT token-based auth
- Persistent sessions

✅ **Dashboard**
- Total applications count
- Status breakdown (Applied, Interviewing, Offer, Rejected, Accepted)
- Charts:
  - Pie chart: Application status distribution
  - Line chart: Applications over time
  - Bar chart: Top companies

✅ **Applications List**
- View all saved applications
- Edit application status
- Update notes & follow-up dates
- Delete applications
- Direct links to job postings

## Pages

### Auth Page
- Login form
- Signup form toggle
- Token management

### Dashboard Page
- Statistics cards
- Interactive charts using Recharts
- Analytics on applications

### Applications Page
- Table view of all applications
- Edit status inline
- Delete functionality
- Responsive design

## Component Structure

```
src/
├── pages/
│   ├── Auth.js          - Authentication
│   ├── Dashboard.js     - Analytics & charts
│   └── Applications.js  - Application management
├── styles/
│   ├── Auth.css
│   ├── Dashboard.css
│   └── Applications.css
├── App.js              - Main app component
├── App.css
├── index.js
└── index.css
```

## API Integration

All API calls use `http://localhost:5000/api` base URL

- Login: `POST /auth/login`
- Signup: `POST /auth/signup`
- Get Applications: `GET /applications`
- Create Application: `POST /applications`
- Update Application: `PATCH /applications/:id`
- Delete Application: `DELETE /applications/:id`
- Dashboard Stats: `GET /applications/dashboard/stats`

## Running Frontend & Backend Together

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Then open `http://localhost:3000` in your browser!
