import React, { useEffect, useState } from "react";

const initial = {
  title: "",
  description: "",
  status: "Todo",
  priority: "Medium",
  dueDate: ""
};
export default function TaskForm({ editingTask, onSave, onCancel, saving }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "Todo",
        priority: editingTask.priority || "Medium",
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ""
      });
    } else {
      setForm(initial);
    }
    setError("");
  }, [editingTask]);

  function change(e) {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError("Title is required");
    setError("");
    await onSave({ ...form, dueDate: form.dueDate || null });
  }

  return (
    <form className="card task-form" onSubmit={submit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingTask ? "EDIT TASK" : "NEW TASK"}</p>
          <h2>{editingTask ? "Update task" : "Create a task"}</h2>
        </div>
      </div>

      {error && <div className="alert">{error}</div>}

      <label>Title<input name="title" value={form.title} onChange={change} placeholder="e.g. Finish portfolio" maxLength="150" /></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} placeholder="Add useful details..." rows="4" /></label>

      <div className="two-col">
        <label>Status
          <select name="status" value={form.status} onChange={change}>
            <option>Todo</option><option>In Progress</option><option>Done</option>
          </select>
        </label>
        <label>Priority
          <select name="priority" value={form.priority} onChange={change}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
      </div>

      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change} /></label>

      <div className="form-actions">
        <button className="primary" disabled={saving}>{saving ? "Saving..." : editingTask ? "Update task" : "Create task"}</button>
        {editingTask && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
