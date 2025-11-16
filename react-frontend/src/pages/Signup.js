// src/pages/Signup.js
import React, { useState } from "react";
import API from "../utils/api";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await API.post("/register", { ...form, role: "user" });
      alert("Registered — please login");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>Create your account</h1>
        <p>Sign up to start ordering delicious food.</p>
      </div>
      <div className="auth-right">
        <div className="auth-card">
          <h2>Sign up</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="input-group">
              <label>Name</label>
              <input value={form.username} onChange={(e)=>setForm({...form, username:e.target.value})} required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} required />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input type="password" value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})} required />
            </div>
            <button type="submit" className="btn primary">Sign up</button>
            {error && <p className="error">{error}</p>}
            <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
          </form>
        </div>
      </div>
    </div>
  );
}
