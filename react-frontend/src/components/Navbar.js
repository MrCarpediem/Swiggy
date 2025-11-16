import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import "../styles/Navbar.css";

export default function Navbar({ theme, setTheme, isAuthenticated }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="navbar">
      <div className="nav-content">

        {/* LOGO */}
        <div className="nav-left">
          <img src="/assets/swiggy.png" className="logo" alt="Swiggy" />
          <nav className={`nav-links ${open ? "open" : ""}`}>
            <Link to="/">Home</Link>
            <Link to="/restaurants">Restaurants</Link>
          </nav>
        </div>

        {/* OPTIONS */}
        <div className="nav-right">
          <ThemeToggle theme={theme} setTheme={setTheme} />

          {isAuthenticated ? (
            <button className="btn logout" onClick={handleLogout}>
              Logout
            </button>
          ) : (
            <>
              <Link className="btn login" to="/login">Sign In</Link>
              <Link className="btn signup" to="/signup">Sign Up</Link>
            </>
          )}

          <button className="hamburger" onClick={() => setOpen(!open)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

      </div>
    </header>
  );
}
