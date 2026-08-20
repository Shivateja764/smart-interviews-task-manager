import React, { useCallback, useEffect, useMemo, useState } from "react";
import api from "../api";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import Analytics from "../components/Analytics";

export default function Dashboard({ dark, setDark, onLogout }) {
  const user = useMemo(() => JSON.parse(localStorage.getItem("taskflow_user") || "{}"), []);
  const [tasks, setTasks] = useState([]);
  const [analytics, setAnalytics] = useState({ total: 0, completed: 0, pending: 0, completionPercentage: 0 });
  const [filters, setFilters] = useState({ search: "", status: "", priority: "", sort: "createdAt", order: "desc", page: 1 });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ ...filters, limit: 8 });
      const [taskRes, analyticsRes] = await Promise.all([
        api.get(`/tasks?${params.toString()}`),
        api.get("/analytics")
      ]);
      setTasks(taskRes.data.tasks);
      setPagination(taskRes.data.pagination);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  function updateFilter(name, value) {
    setFilters((f) => ({ ...f, [name]: value, page: 1 }));
  }

  async function saveTask(payload) {
    setSaving(true);
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, payload);
      } else {
        await api.post("/tasks", payload);
      }
      setEditingTask(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save task");
    } finally {
      setSaving(false);
    }
  }

  async function completeTask(id) {
    try { await api.patch(`/tasks/${id}/complete`); await load(); }
    catch (err) { setError(err.response?.data?.message || "Could not complete task"); }
  }

  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;
    try { await api.delete(`/tasks/${id}`); await load(); }
    catch (err) { setError(err.response?.data?.message || "Could not delete task"); }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">TaskFlow</div>
        <div className="topbar-actions">
          <button className="icon-btn" onClick={() => setDark(!dark)} title="Toggle dark mode">{dark ? "☀️" : "🌙"}</button>
          <span className="user-name">Hi, {user.name || "User"}</span>
          <button className="ghost" onClick={onLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>Task dashboard</h1>
            <p className="muted">Plan work, monitor progress and stay on top of deadlines.</p>
          </div>
        </section>

        <Analytics data={analytics} />

        <div className="workspace">
          <TaskForm
            editingTask={editingTask}
            onSave={saveTask}
            onCancel={() => setEditingTask(null)}
            saving={saving}
          />

          <section className="card task-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">TASKS</p>
                <h2>Your tasks <span className="count">{pagination.total}</span></h2>
              </div>
            </div>

            <div className="filters">
              <input
                placeholder="Search by title..."
                value={filters.search}
                onChange={(e) => updateFilter("search", e.target.value)}
              />
              <select value={filters.status} onChange={(e) => updateFilter("status", e.target.value)}>
                <option value="">All status</option>
                <option>Todo</option><option>In Progress</option><option>Done</option>
              </select>
              <select value={filters.priority} onChange={(e) => updateFilter("priority", e.target.value)}>
                <option value="">All priority</option>
                <option>Low</option><option>Medium</option><option>High</option>
              </select>
              <select value={filters.sort} onChange={(e) => updateFilter("sort", e.target.value)}>
                <option value="createdAt">Newest</option>
                <option value="dueDate">Due date</option>
                <option value="priority">Priority</option>
              </select>
            </div>

            {error && <div className="alert">{error}</div>}

            {loading ? (
              <div className="empty">Loading tasks...</div>
            ) : tasks.length === 0 ? (
              <div className="empty">
                <strong>No tasks found</strong>
                <span>Create a task or change your filters.</span>
              </div>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={setEditingTask}
                    onDelete={deleteTask}
                    onComplete={completeTask}
                  />
                ))}
              </div>
            )}

            <div className="pagination">
              <button disabled={pagination.page <= 1} onClick={() => setFilters(f => ({...f, page: f.page - 1}))}>Previous</button>
              <span>Page {pagination.page} of {pagination.pages}</span>
              <button disabled={pagination.page >= pagination.pages} onClick={() => setFilters(f => ({...f, page: f.page + 1}))}>Next</button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
