// src/pages/AdminPanel.js
import React, { useEffect, useState } from "react";
import API from "../utils/api";

export default function AdminPanel() {
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    API.get("/admin/dashboard")
      .then(res => setMsg(res.data.message))
      .catch(err => setMsg(err.response?.data?.message || "Error"));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Admin Panel</h2>
      <p>{msg || "Loading..."}</p>
    </div>
  );
}
