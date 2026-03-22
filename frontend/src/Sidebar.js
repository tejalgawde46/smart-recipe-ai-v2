import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Sidebar({ user, setUser, setSidebarOpen }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setOpen(!open);
    setSidebarOpen && setSidebarOpen(!open); // notify App.js
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
    setOpen(false);
    setSidebarOpen && setSidebarOpen(false);
  };

  return (
    <>
      {/* Hamburger Icon */}
      <div
        className="hamburger"
        onClick={toggleSidebar}
        style={{
          position: "fixed",
          top: "15px",
          left: "15px",
          zIndex: 1001,
          cursor: "pointer",
          fontSize: "28px",
          color: "#ff1493",
          userSelect: "none",
        }}
      >
        &#9776;
      </div>

      {/* Sidebar */}
      <div
        className={`sidebar ${open ? "open" : ""}`}
        style={{
          position: "fixed",
          top: 0,
          left: open ? 0 : "-250px",
          width: "250px",
          height: "100%",
          background: "#fff5f8",
          boxShadow: "2px 0 10px rgba(0,0,0,0.2)",
          transition: "0.3s",
          zIndex: 1000,
          padding: "20px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        

        {/* Links */}
        <nav style={{ marginTop: "20px", flexGrow: 1, display: "flex", flexDirection: "column", gap: "15px" }}>
          {[
            { name: "Home", path: "/" },
            { name: "Discover", path: "/discover" },
            { name: "About", path: "/about" },
            { name: "AI Recipe Generator", path: "/ai-generator" },
            { name: "Cooking Assistant", path: "/assistant" },
            { name: "Leftover Recipes", path: "/leftover" },
            
            { name: "Grocery List Generator", path: "/grocery" },
            { name: "Analytics", path: "/analytics" },
          ].map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={toggleSidebar}
              style={{
                textDecoration: "none",
                color: "#333",
                padding: "8px",
                borderRadius: "5px",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#f5a5ba")}
              onMouseLeave={(e) => (e.target.style.background = "transparent")}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        

        {/* Auth */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {user ? (
            <>
              <span style={{ fontWeight: "bold" }}>Hi, {user.name}</span>
              <button
                onClick={handleLogout}
                style={{ padding: "10px", borderRadius: "5px", background: "#ff4c4c", color: "#fff", border: "none" }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                style={{ padding: "10px", borderRadius: "5px", background: "#ff6b81", color: "#fff", border: "none" }}
              >
                Login
              </button>
              <button
                onClick={() => navigate("/register")}
                style={{ padding: "10px", borderRadius: "5px", background: "#6b5bff", color: "#fff", border: "none" }}
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="overlay"
          onClick={toggleSidebar}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.3)",
            zIndex: 999,
          }}
        />
      )}
    </>
  );
}