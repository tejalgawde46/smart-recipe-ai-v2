import React, { useState } from "react";  
import { Link, useNavigate } from "react-router-dom";  

function Navbar({ user, setUser }) {  
  const [query, setQuery] = useState("");  
  const navigate = useNavigate();  

  const handleSearch = () => {  
    if (!query.trim()) return;  
    navigate(`/discover?search=${encodeURIComponent(query)}`);  
    setQuery("");  
  };  

  // ✅ Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/"); // redirect to home after logout
  };

  return (  
    <nav>  
      <h1>Smart Recipe AI</h1>  
      <ul>  
        <li><Link to="/">Home</Link></li>  
        <li><Link to="/discover">Discover</Link></li>  
        <li><Link to="/about">About</Link></li>  
      </ul>  
      <div className="search-container">  
        <input  
          type="text"  
          placeholder="Search ingredients..."  
          value={query}  
          onChange={(e) => setQuery(e.target.value)}  
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}  
        />  
        <button onClick={handleSearch}>Search</button>  
      </div>  


      <li>
  <Link to="/favorites">Favorites</Link>
</li>

      {/* ✅ Login/Register or Logout buttons */}
      <div className="auth-buttons">
  {user ? (
    <>
      <span className="user-greeting">Hi, {user.name}</span>
      <button className="btn logout-btn" onClick={handleLogout}>Logout</button>
    </>
  ) : (
    <>
      <Link to="/login">
        <button className="btn login-btn">Login</button>
      </Link>
      <Link to="/register">
        <button className="btn register-btn">Register</button>
      </Link>
    </>
  )}
</div>
    </nav>  
  );  
}  

export default Navbar;