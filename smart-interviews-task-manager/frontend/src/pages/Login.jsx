import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("taskflow_token", data.token);
      localStorage.setItem("taskflow_user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand">TaskFlow</div>
        <p className="eyebrow">TASK MANAGEMENT</p>
        <h1>Welcome back</h1>
        <p className="muted">Sign in to manage your tasks and track progress.</p>
        {error && <div className="alert">{error}</div>}
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} required /></label>
        <button className="primary full" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
        <p className="switch">Don't have an account? <Link to="/register">Create one</Link></p>
      </form>
    </main>
  );
}
