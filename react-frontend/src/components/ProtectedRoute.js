// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, currentUser, requiredRole }) {
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (requiredRole && currentUser.role !== requiredRole) {
    // unauthorized
    return <div style={{ padding: 40 }}>403 — Access denied</div>;
  }
  return children;
}
