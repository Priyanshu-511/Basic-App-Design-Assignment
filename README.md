# Basic App Design Assignment

A learning application where users log in, view interactive course content (text, video, and quizzes), and have all activity tracked as clickstream data.

## Features

- User signup/login with JWT authentication
- Course dashboard with text, video, and quiz modules
- Clickstream tracking of page views, clicks, video actions, and quiz submissions
- CSV export of all logged activity

## Tech Stack

- **Frontend:** React, Vite, React Router
- **Backend:** Express, MongoDB, Mongoose
- **Auth:** JWT (httpOnly cookie), bcrypt password hashing

## Project Structure

```
backend/
├── database/
│   └── db.js            # MongoDB connection
├── middleware/
│   └── auth.js           # JWT generate/verify
├── model/
│   ├── schema.js         # User model
│   └── clickStream.js    # Clickstream event model
├── routes/
│   ├── authRoutes.js     # /api/auth (signup, login)
│   └── log.js             # /api/logs (import, export)
├── utils/
│   └── logImport.js      # Timestamp disambiguation + bulk insert
├── server.js              # App entrypoint
└── package.json

frontend/
├── src/
│   ├── api/
│   │   └── client.js      # Shared fetch wrapper
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   ├── NavBar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── TextBlock.jsx
│   │   ├── VideoBlock.jsx
│   │   └── QuizBlock.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── CoursePage.jsx
│   │   └── ExportLogs.jsx
│   ├── data/
│   │   └── courses.js
│   ├── utils/
│   │   └── tracker.js     # Clickstream event queue + flush
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Setup

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

## Environment Variables

Backend `.env`:
```
MONGODB_URI=
SECRET_KEY=
PORT=
CLIENT_ORIGIN=
```

Frontend `.env`:
```
VITE_API=
```