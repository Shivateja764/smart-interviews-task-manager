import React, { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function Protected({ children }) {
  return localStorage.getItem("taskflow_token") ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [dark, setDark] = useState(localStorage.getItem("taskflow_dark") === "1");
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("taskflow_dark", dark ? "1" : "0");
  }, [dark]);

  function logout() {
    localStorage.removeItem("taskflow_token");
    localStorage.removeItem("taskflow_user");
    navigate("/login");
  }

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/*"
        element={
          <Protected>
            <Dashboard dark={dark} setDark={setDark} onLogout={logout} />
          </Protected>
        }
      />
    </Routes>
  );
}
