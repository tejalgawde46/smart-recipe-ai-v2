//App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import Sidebar from "./Sidebar";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import About from "./pages/About";
import AIRecipeGenerator from "./pages/AIRecipeGenerator";
import CookingAssistant from "./pages/CookingAssistant";
import LeftoverRecipes from "./pages/LeftoverRecipes";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Analytics from "./pages/Analytics";
import Grocery from "./pages/Grocery";
import Favorites from "./pages/Favorites";
import RecipeDetail from "./pages/RecipeDetail";

function App() {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) setUser(JSON.parse(userData));
  }, []);

  return (
    <Router>
      <div className="App" style={{ display: "flex" }}>
        {/* Sidebar */}
        <Sidebar user={user} setUser={setUser} setSidebarOpen={setSidebarOpen} />

        {/* Main content */}
        <div
          className="main-content"
          style={{
            marginLeft: sidebarOpen ? "250px" : "0",
            transition: "margin-left 0.3s ease",
            width: "100%",
          }}
        >
          
          <Navbar user={user} setUser={setUser} />
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/discover" element={<Discover user={user} />} />
            <Route path="/about" element={<About />} />
            <Route path="/ai-generator" element={<AIRecipeGenerator />} />
            <Route path="/assistant" element={<CookingAssistant />} />
            <Route path="/leftover" element={<LeftoverRecipes user={user} />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register setUser={setUser} />} />
            <Route path="/grocery" element={<Grocery user={user} />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/recipe/:id" element={<RecipeDetail />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;