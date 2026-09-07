# To-Do List App

A full-stack task management application with a React frontend and a Node.js/Express backend. Supports creating, updating, and deleting tasks — each with a title, priority, due date, and status — through a clean, responsive UI.

## Features

- Create, edit, and delete tasks (full CRUD, no separate "complete" toggle — status is a task field)
- Each task has a title, priority, due date, and status
- Single reusable form (`TaskForm`) handles both creating new tasks and editing existing ones
- Responsive UI styled with Tailwind CSS
- REST API communication between frontend and backend via Axios
- CORS-enabled Express server for local frontend-backend communication

## Tech Stack

**Frontend:** React (functional components + hooks), Tailwind CSS, Axios
**Backend:** Node.js, Express.js
**Data Storage:** In-memory (no database — tasks reset when the server restarts)

## Project Structure

```
TO-DO-LIST-APP/
├── todo-frontend/
│   └── src/
│       ├── App.js         # Root component — manages task state and API calls
│       ├── TaskForm.js     # Add/edit form (shared for both actions)
│       └── TaskList.js     # Renders the task list, handles edit/delete triggers
├── todo-backend/
│   └── server.js          # Express REST API (in-memory task storage)
├── package.json
└── package-lock.json
```

## Getting Started

### Prerequisites
- Node.js (v16+)

### Backend Setup
```bash
cd todo-backend
npm install
node server.js
```
Backend runs at `http://localhost:5000`.

### Frontend Setup
```bash
cd todo-frontend
npm install
npm start
```
Frontend runs at `http://localhost:3000` and communicates with the backend API.

## API Endpoints

| Method | Endpoint | Description | Required Body |
|--------|----------|-------------|----------------|
| GET | `/tasks` | Fetch all tasks | — |
| POST | `/tasks` | Create a new task | `title`, `priority`, `dueDate`, `status` |
| PUT | `/tasks/:id` | Update a task (partial updates supported) | any of `title`, `priority`, `dueDate`, `status` |
| DELETE | `/tasks/:id` | Delete a task | — |

## Notes

- Task data is stored in memory and is **not persisted** — restarting the backend clears all tasks. This was a deliberate scope choice to keep the project focused on the CRUD flow and API design rather than database setup.

## Future Improvements

- Persistent storage with MongoDB or PostgreSQL
- User authentication (per-user task lists)
- Sorting/filtering by priority, due date, or status
