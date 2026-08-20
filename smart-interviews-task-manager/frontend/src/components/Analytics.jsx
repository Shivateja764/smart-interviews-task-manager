import React from "react";

export default function Analytics({ data }) {
  const cards = [
    ["Total tasks", data.total, "All tasks"],
    ["Completed", data.completed, "Status: Done"],
    ["Pending", data.pending, "Still in progress"],
    ["Completion", `${data.completionPercentage}%`, "Overall progress"]
  ];

  return (
    <section className="analytics-grid">
      {cards.map(([title, value, hint]) => (
        <div className="stat-card" key={title}>
          <span>{title}</span>
          <strong>{value}</strong>
          <small>{hint}</small>
        </div>
      ))}
    </section>
  );
}
