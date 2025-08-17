import React from "react";

function TaskItem({ task, onEdit, onDelete }) {
  // Priority color coding (border instead of background for cleaner look)
  const colors = {
    High: "border-red-500",
    Medium: "border-yellow-500",
    Low: "border-green-500",
  };

  return (
    <div
      className={`bg-white shadow-md rounded-lg p-4 mb-4 border-l-4 ${colors[task.priority]} flex justify-between items-start`}
    >
      {/* Task details */}
      <div>
        <h3 className="text-lg font-semibold mb-1">{task.title}</h3>
        <p className="text-sm text-gray-600">📌 Priority: {task.priority}</p>
        <p className="text-sm text-gray-600">📅 Due: {task.dueDate}</p>
        <p className="text-sm text-gray-600">⚡ Status: {task.status}</p>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-2">
        <button
          onClick={onEdit}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
        >
          ✏️ Edit
        </button>
        <button
          onClick={onDelete}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
