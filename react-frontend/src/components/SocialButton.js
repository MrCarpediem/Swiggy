// src/components/SocialButton.js
import React from "react";

export default function SocialButton({ provider, onClick }) {
  return (
    <button className={`social-btn social-${provider}`} onClick={onClick}>
      <span className="social-label">{provider === "google" ? "Continue with Google" : "Continue with Apple"}</span>
    </button>
  );
}
