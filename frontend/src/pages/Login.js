import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./auth.css";

export default function Login({ setUser }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();


  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);

        navigate("/"); // redirect to home

      } else {

        setError(data.message || "Login failed");

      }

    } catch (err) {

      console.error(err);
      setError("Server error. Please try again.");

    }

    setLoading(false);

  };


  return (
    <div className="auth-page">

      <form className="auth-form" onSubmit={handleLogin}>

        <h2>Login</h2>

        {error && <p className="auth-error">{error}</p>}

        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn auth-btn" disabled={loading}>

          {loading ? "Logging in..." : "Login"}

        </button>

      </form>

    </div>
  );
}