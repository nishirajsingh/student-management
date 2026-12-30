# Student Management System

A simple fullstack project with a Node/Express backend and a plain HTML/CSS/JS frontend.

---

## What it does

- Shows a list of students in a table
- Filter by active or inactive students
- Shows total student count

---

## Project Structure

```
Student-Management-System/
├── backend/
│   ├── server.js
│   └── package.json
└── frontend/
    ├── index.html
    ├── script.js
    └── style.css
```

---

## How to run

**1. Start the backend**

```bash
cd backend
npm install
node server.js
```

Server runs on `http://localhost:3000`

**2. Open the frontend**

Open `frontend/index.html` with Live Server in VS Code (runs on port 5500).

---

## API Routes

| Method | Route | What it returns |
|--------|-------|-----------------|
| GET | /api/students | all students |
| GET | /api/students/active | only active students |
| GET | /api/students/inactive | only inactive students |
| GET | /api/students/count | total count |

---

## Tech used

- Node.js + Express
- CORS
- Vanilla JS (fetch API)
- HTML + CSS
