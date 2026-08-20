import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("taskflow_token", data.token);
      localStorage.setItem("taskflow_user", JSON.stringify(data.user));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <div className="brand">TaskFlow</div>
        <p className="eyebrow">GET STARTED</p>
        <h1>Create your account</h1>
        <p className="muted">Start organizing your work in one place.</p>
        {error && <div className="alert">{error}</div>}
        <label>Name<input value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required maxLength="80" /></label>
        <label>Email<input type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} required /></label>
        <label>Password<input type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} minLength="6" required /></label>
        <button className="primary full" disabled={loading}>{loading ? "Creating..." : "Create account"}</button>
        <p className="switch">Already registered? <Link to="/login">Sign in</Link></p>
      </form>
    </main>
  );
}
