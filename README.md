# Task Manager App

React frontend and Express backend. Tasks are kept in memory, so they reset when the server restarts.

## Backend Setup
1. cd backend
2. npm install
3. npm start (runs on port 4000)

## Frontend Setup
1. cd frontend
2. npm install
3. npm start (runs on port 3000)

## API Endpoints
- GET /api/tasks - get all tasks
- POST /api/tasks - create a task (201)
- PUT /api/tasks/:id - update a task
- DELETE /api/tasks/:id - delete a task (204)
- PATCH /api/tasks/:id/toggle - toggle completion

Body for POST/PUT: `{ "title": "Buy milk", "description": "2 liters", "priority": "high" }`

Title is required (max 50 chars), description is optional (max 200), priority is low / medium / high. Errors return `{ "error": "..." }` with 400, 404 or 500.

## Design Decisions
- Vite instead of Create React App (deprecated), so files are .jsx.
- The carousel uses a position that only goes up or down, and each slot shows `tasks[slot % length]`, so it loops without cloning slides. Only the visible cards plus one on each side are rendered.
- Validation runs in the form and on the backend.

## Time Spent
- Backend: ~1 hour
- Frontend: ~1 hour 45 min (carousel ~35 min)
- Styling and fixes: ~15 min
- README: ~10 min
(more accurate in the commit history)
