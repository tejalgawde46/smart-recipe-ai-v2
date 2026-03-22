import React, { useState } from "react";
import "./auth.css";
import { useNavigate } from "react-router-dom";

export default function Register({ setUser }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [success, setSuccess] = useState("");


  const handleRegister = async (e) => {

    e.preventDefault();

    setError("");
    setLoading(true);

    try {

      const res = await fetch("http://localhost:5000/api/auth/register", {

        method: "POST",

        headers: { "Content-Type": "application/json" },

        body: JSON.stringify({ name, email, password }),

      });

      const data = await res.json();


      if (res.ok) {

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  setUser(data.user);

  setSuccess("Account created successfully ✓ Redirecting...");

  setTimeout(() => {
    navigate("/");
  }, 1200);

} else {

  setError(data.message || "Registration failed");

}

    } catch (err) {

      console.error(err);
      setError("Server error. Please try again.");

    }

    setLoading(false);

  };


  return (

    <div className="auth-page">

      <form className="auth-form" onSubmit={handleRegister}>

        <h2>Register</h2>

        {error && <p className="auth-error">{error}</p>}

        {success && <p className="auth-success">{success}</p>}
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <p className="auth-link" onClick={() => navigate("/login")}>
          Already have an account? Login
        </p>

        <button
          type="submit"
          className="btn auth-btn"
          disabled={loading}
        >

          {loading ? "Creating account..." : "Register"}

        </button>

      </form>

    </div>

  );

}