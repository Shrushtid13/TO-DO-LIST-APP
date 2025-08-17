import React, { useState, useEffect } from "react";

function TaskForm({ onSubmit, initialData }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");

  // If editing, fill form with current task data
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setPriority(initialData.priority);
      setDueDate(initialData.dueDate);
      setStatus(initialData.status);
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, priority, dueDate, status });
    // Clear form after adding
    setTitle("");
    setPriority("Low");
    setDueDate("");
    setStatus("Pending");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 mb-6"
    >
      <h2 className="text-xl font-bold mb-4">
        {initialData ? "✏️ Edit Task" : "➕ Add New Task"}
      </h2>

      {/* Title */}
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Task Title</label>
        <input
          className="border p-2 w-full rounded"
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      {/* Priority */}
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Priority</label>
        <select
          className="border p-2 w-full rounded"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      {/* Due Date */}
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Due Date</label>
        <input
          type="date"
          className="border p-2 w-full rounded"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      {/* Status */}
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Status</label>
        <select
          className="border p-2 w-full rounded"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      {/* Button */}
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded w-full">
        {initialData ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;
