import React from "react";

function formatDate(date) {
  if (!date) return "No due date";

  return new Date(date).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onComplete
}) {
  const overdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== "Done";

  return (
    <article
      className={`task-card ${task.status === "Done" ? "done" : ""}`}
    >
      <div className="task-main">
        <div className="task-title-row">
          <h3>{task.title}</h3>

          <span className={`priority ${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className="task-description">
            {task.description}
          </p>
        )}

        <div className="task-meta">
          <span
            className={`status status-${task.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {task.status}
          </span>

          <span className={overdue ? "overdue" : ""}>
            Due: {formatDate(task.dueDate)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        {task.status !== "Done" && (
          <button
            className="small success"
            onClick={() => onComplete(task._id)}
          >
            Complete
          </button>
        )}

        <button
          className="small"
          onClick={() => onEdit(task)}
        >
          Edit
        </button>

        <button
          className="small danger"
          onClick={() => onDelete(task._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}