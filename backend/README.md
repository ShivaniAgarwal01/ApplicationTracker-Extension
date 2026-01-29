# Job Application Tracker - Backend

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Create PostgreSQL Database
```sql
CREATE DATABASE applytrack;
```

### 3. Configure Environment Variables
Create a `.env` file (copy from `.env.example`):
```bash
PORT=5000
DB_NAME=applytrack
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
JWT_SECRET=supersecretkey
```

### 4. Run Development Server
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Applications (Protected)
- `GET /api/applications` - Get all applications
- `GET /api/applications/:id` - Get single application
- `POST /api/applications` - Save new job application
- `PATCH /api/applications/:id` - Update application status
- `DELETE /api/applications/:id` - Delete application
- `GET /api/applications/dashboard/stats` - Get analytics

## Database Schema

### Users Table
- `id` (UUID) - Primary key
- `email` (String) - Unique email
- `password` (String) - Hashed password
- `name` (String) - User name
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

### Applications Table
- `id` (UUID) - Primary key
- `userId` (UUID) - Foreign key to User
- `company` (String) - Company name
- `position` (String) - Job position
- `location` (String) - Job location
- `jobUrl` (String) - Job posting URL
- `salary` (String) - Salary info
- `status` (ENUM) - Applied/Interviewing/Rejected/Offer/Accepted
- `appliedDate` - Application date
- `followUpDate` - Follow-up reminder date
- `notes` (Text) - User notes
- `source` (ENUM) - LinkedIn/Indeed/Company Website/Other
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

## Example Requests

### Sign Up
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Save Application
```bash
POST /api/applications
Authorization: Bearer <token>
Content-Type: application/json

{
  "company": "Google",
  "position": "Software Engineer",
  "location": "Mountain View, CA",
  "jobUrl": "https://...",
  "salary": "$150k-$200k",
  "source": "LinkedIn"
}
```

### Update Application
```bash
PATCH /api/applications/<id>
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "Interviewing",
  "notes": "Phone interview scheduled",
  "followUpDate": "2026-02-15"
}
```

### Get Dashboard Stats
```bash
GET /api/applications/dashboard/stats
Authorization: Bearer <token>
```
