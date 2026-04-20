# SkillBridge – Internship & Skill Matching Platform

## Stack
- **Frontend**: React + Vite, React Router, Socket.io-client, Recharts
- **Backend**: Node.js + Express, MongoDB + Mongoose, Socket.io, JWT

---

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017

### 1. Backend Setup
```bash
cd backend
npm install
npm run seed       # Creates admin user + sample assessments
npm run dev        # Starts on http://localhost:5000
```

**Default Admin Login:**
- Email: `admin@skillbridge.com`
- Password: `admin123`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev        # Starts on http://localhost:5173
```

---

## Features

### Student
- Register/Login → Dashboard with recommended internships
- Browse & apply to internships with cover letter
- Take skill assessments → earn badges & points
- Track application status (pending/shortlisted/accepted/rejected)
- View mentor feedback & interview schedule
- Leaderboard with points ranking
- Real-time chat with mentors

### Mentor / Company
- Post & manage internship listings
- Review student applications with profiles & GitHub links
- Shortlist / Accept / Reject applicants
- Provide feedback & ratings
- Create skill assessments
- Real-time chat with students

### Admin
- Platform stats dashboard (users, internships, placement rate)
- User management (approve/delete)
- Mentor verification panel
- Internship moderation (toggle active/inactive)

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/internships | List internships |
| GET | /api/internships/recommended | AI-matched recommendations |
| POST | /api/applications/:id/apply | Apply to internship |
| GET | /api/assessments | List assessments |
| POST | /api/assessments/:id/submit | Submit assessment |
| GET | /api/messages/contacts | Chat contacts |
| GET | /api/admin/stats | Platform stats |

---

## Folder Structure
```
SkillBridge/
├── backend/
│   ├── server/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   └── seed.js
└── frontend/
    └── src/
        ├── components/common/
        ├── context/AuthContext.jsx
        ├── pages/
        │   ├── student/
        │   ├── mentor/
        │   ├── admin/
        │   └── Chat.jsx
        └── services/api.js
```
