// src/pages/Login.js
import React, { useState } from "react";
import API from "../utils/api";
import { Link } from "react-router-dom";
import "../styles/Auth.css";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await API.post("/login", form);
      const { token, user } = res.data;
      onLogin(token, user);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>Join Swiggy Clone 🧡</h1>
        <p>Sign in to order from nearby restaurants.</p>
      </div>
      <div className="auth-right">
        <div className="auth-card">
          <h2>Sign in</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label>Username</label>
              <input value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} required />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} required />
            </div>
            <button type="submit" className="btn primary">Login</button>
            {error && <p className="error">{error}</p>}
            <p className="auth-switch">New? <Link to="/signup">Create an account</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
}
