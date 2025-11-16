// src/App.js
import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import API, { setToken } from "./utils/api";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminPanel from "./pages/AdminPanel";
import ProtectedRoute from "./components/ProtectedRoute";
import "./styles/globals.css";

export default function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // on mount, if token present fetch /me
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    API.get("/me")
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.warn("invalid token clearing", err?.message);
        setToken(null);
        setUser(null);
      });
  }, []);

  const handleLogin = (token, userData) => {
    setToken(token);
    setUser(userData);
    navigate("/restaurants");
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    navigate("/");
    window.location.reload(); // quick cleanup
  };

  return (
    <>
      <Navbar isAuthenticated={!!user} user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route
          path="/login"
          element={<Login onLogin={handleLogin} />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin" currentUser={user}>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<div style={{ padding: 40 }}>Not found</div>} />
      </Routes>
    </>
  );
}
