import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null); // Task being edited

  // Get all tasks from backend
  const getTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  // Add a new task
  const addTask = async (task) => {
    await axios.post("http://localhost:5000/tasks", task);
    getTasks();
  };

  // Update an existing task
  const updateTask = async (id, task) => {
    await axios.put(`http://localhost:5000/tasks/${id}`, task);
    getTasks();
    setEditTask(null);
  };

  // Delete a task
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    getTasks();
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">✅ Todo List</h1>

      {/* Form to add or edit */}
      <TaskForm
        onSubmit={editTask ? (t) => updateTask(editTask.id, t) : addTask}
        initialData={editTask}
      />

      {/* Task list */}
      <TaskList tasks={tasks} onEdit={setEditTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;