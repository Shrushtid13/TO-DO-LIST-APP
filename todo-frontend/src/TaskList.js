import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, onEdit, onDelete }) {
  // Sort tasks by priority High → Medium → Low
  const priorityRank = { High: 1, Medium: 2, Low: 3 };
  const sorted = [...tasks].sort(
    (a, b) => priorityRank[a.priority] - priorityRank[b.priority]
  );

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-4">📋 Task List</h2>

      {sorted.length === 0 ? (
        <p className="text-gray-500 text-center">No tasks yet. Add one above 👆</p>
      ) : (
        <div className="space-y-4">
          {sorted.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={() => onEdit(task)}
              onDelete={() => onDelete(task.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;

