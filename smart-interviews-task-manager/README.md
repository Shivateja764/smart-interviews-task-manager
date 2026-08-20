# TaskFlow – Smart Interviews Full Stack Assignment

A full-stack Task Management System built for the Smart Interviews SDE Intern + FTE Round 1 assignment.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Authentication: JWT + bcrypt
- UI: Responsive CSS with dark mode

## Features
- User signup/login with JWT authentication
- Create, view, update and delete tasks
- Mark tasks completed
- Task fields: title, description, status, priority, due date
- Search by title
- Filter by status and priority
- Sort by due date and priority
- Pagination
- Analytics: total, completed, pending, completion percentage
- Loading and error states
- Protected API routes
- Role-aware authorization at the task level (users can only access their own tasks)
- MongoDB indexes for common task queries
- Responsive and dark-mode UI

## Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```

Start:
```bash
npm run dev
```

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
```

`.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start:
```bash
npm run dev
```

Open the URL shown by Vite, normally `http://localhost:5173`.

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Tasks
- `GET /api/tasks`
- `POST /api/tasks`
- `GET /api/tasks/:id`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `PATCH /api/tasks/:id/complete`

### Analytics
- `GET /api/analytics`

All task and analytics endpoints require:
`Authorization: Bearer <JWT>`

## Suggested GitHub submission structure
```text
smart-interviews-task-manager/
├── backend/
├── frontend/
├── .gitignore
└── README.md
```

## Deployment
Recommended:
- Frontend: Vercel/Netlify
- Backend: Render/Railway
- Database: MongoDB Atlas

For deployment, set the same environment variables on the hosting platform and change `VITE_API_URL` to the deployed backend API URL.

## Submission
1. Push the complete repository to GitHub.
2. Make sure the README contains setup steps, API endpoints and design decisions.
3. Add a live demo URL if deployed.
4. Open the Google Form provided in the assignment email/document.
5. Submit the GitHub repository URL and live link if available.
6. Submit the form before **21 August 2026, 5:00 PM**.
