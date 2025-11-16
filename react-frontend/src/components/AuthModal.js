// src/components/AuthModal.js
import React from "react";
import "./../pages/Signup.css"; // shared styling (modal-card etc)

export default function AuthModal({ children, onClose, title }) {
  return (
    <div className="auth-overlay" onMouseDown={onClose}>
      <div className="auth-card" onMouseDown={(e) => e.stopPropagation()}>
        <button className="auth-close" onClick={onClose} aria-label="Close">✕</button>
        {title && <h2 className="auth-title">{title}</h2>}
        <div className="auth-content">{children}</div>
      </div>
    </div>
  );
}
