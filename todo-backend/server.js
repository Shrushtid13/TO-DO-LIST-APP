// ===============================
// Simple Todo List Backend
// ===============================

// 1. Import required packages
const express = require("express");
const cors = require("cors");

// 2. Create an Express app
const app = express();

// 3. Use middlewares
app.use(cors()); // Allows requests from frontend
app.use(express.json()); // Allows JSON data in requests

// 4. Store tasks in memory (no database)
let tasks = [];
let currentId = 1; // To give each task a unique id

// -------------------------------
// GET /tasks → Get all tasks
// -------------------------------
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// -------------------------------
// POST /tasks → Add a new task
// -------------------------------
app.post("/tasks", (req, res) => {
  const { title, priority, dueDate, status } = req.body;

  // Check if all fields are given
  if (!title || !priority || !dueDate || !status) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newTask = {
    id: currentId++, // Unique id
    title,
    priority,
    dueDate,
    status
  };

  tasks.push(newTask);
  res.status(201).json(newTask); // Return created task
});

// -------------------------------
// PUT /tasks/:id → Update a task
// -------------------------------
app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, priority, dueDate, status } = req.body;

  // Find task
  const task = tasks.find(t => t.id === taskId);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  // Update only given fields
  if (title) task.title = title;
  if (priority) task.priority = priority;
  if (dueDate) task.dueDate = dueDate;
  if (status) task.status = status;

  res.json(task);
});

// -------------------------------
// DELETE /tasks/:id → Remove a task
// -------------------------------
app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === taskId);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  res.status(204).send(); // No content
});

// -------------------------------
// Start the server
// -------------------------------
app.listen(5000, () => {
  console.log("✅ Backend running at http://localhost:5000");
});
