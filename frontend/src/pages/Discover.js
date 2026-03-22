import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Discover() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const searchQuery = params.get("search");

  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [trendingRecipes, setTrendingRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  const categories = [
    { name: "Vegetarian", query: "vegetables" },
    { name: "Chicken", query: "chicken" },
    { name: "Egg Recipes", query: "eggs" },
    { name: "Pasta", query: "pasta" },
  ];

  // Fetch recipes
  useEffect(() => {
  const fetchRecipes = async () => {
    try {
      setLoading(true);

      // 1️⃣ Determine featured/search URL
      let featuredUrl = "http://localhost:5000/api/recipes";

      if (searchQuery) {
        if (searchQuery.includes(",")) {
          // Multiple ingredients
          featuredUrl = `http://localhost:5000/api/recipes/find?ingredients=${encodeURIComponent(
            searchQuery
          )}`;
        } else {
          // Single query
          featuredUrl = `http://localhost:5000/api/recipes/search-all?query=${encodeURIComponent(
            searchQuery
          )}`;
        }
      }

      // 2️⃣ Fetch featured/search and trending recipes in parallel
      const [featuredRes, trendingRes] = await Promise.all([
        axios.get(featuredUrl),
        axios.get("http://localhost:5000/api/trending"),
      ]);

      // 3️⃣ Set featured recipes (array directly from response)
      setFeaturedRecipes(
        Array.isArray(featuredRes.data) ? featuredRes.data.slice(0, 6) : []
      );

      // 4️⃣ Set trending recipes (inside trendingRes.data.trending)
      setTrendingRecipes(
        trendingRes.data && Array.isArray(trendingRes.data.trending)
          ? trendingRes.data.trending
          : []
      );
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setFeaturedRecipes([]);
      setTrendingRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  fetchRecipes();
}, [searchQuery]);

  // Chatbot message
  const sendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = { from: "user", text: chatInput };
    setChatMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/recipes/search?ingredient=${encodeURIComponent(chatInput)}`
      );

      const recipes = Array.isArray(res.data) ? res.data : [];
      let botText = "";

      if (recipes.length > 0) {
        botText =
          "I found these recipes for you:\n" +
          recipes.map((r) => `- ${r.name}`).join("\n");
      } else {
        botText = "No recipes found. Try another ingredient!";
      }

      setChatMessages((prev) => [...prev, { from: "bot", text: botText }]);
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [
        ...prev,
        { from: "bot", text: "Error finding recipes." },
      ]);
    }

    setChatInput("");
  };

  return (
    <div className="home-container">
      {/* HERO */}
      <section className="discover-hero App-header">
        <h2>Discover Recipes</h2>
        <p>Find recipes based on ingredients, mood, or cuisine.</p>
      </section>

      {/* SEARCH BAR */}
      <section className="discover-search">
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button
          onClick={() => {
            if (searchText.trim()) {
              window.location.href = `/discover?search=${searchText}`;
            }
          }}
        >
          Search
        </button>
      </section>

      {/* FEATURED RECIPES */}
      <section className="home-featured">
        <h3>Recipes</h3>
        <div className="featured-container horizontal-scroll">
          {loading ? (
            <p>Loading recipes...</p>
          ) : featuredRecipes.length > 0 ? (
            featuredRecipes.map((recipe) => (
              <div className="featured-card recipe-card fade-in" key={recipe._id}>
                {recipe.img && <img src={recipe.img} alt={recipe.name} />}
                <h4>{recipe.name}</h4>
                {recipe.mood && (
                  <p>
                    <strong>Mood:</strong> {recipe.mood}
                  </p>
                )}
                {recipe.ingredients && (
                  <p>
                    <strong>Ingredients:</strong>{" "}
                    {recipe.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className={
                          searchQuery &&
                          ing.toLowerCase().includes(searchQuery.toLowerCase())
                            ? "highlight"
                            : ""
                        }
                      >
                        {ing}
                        {i !== recipe.ingredients.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p>No recipes found.</p>
          )}
        </div>
      </section>

      {/* QUICK CATEGORIES */}
      <section className="home-categories">
        <h3>Quick Categories</h3>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link
              key={cat.query}
              to={`/discover?search=${encodeURIComponent(cat.query)}`}
              className="category-card"
            >
              <h4>{cat.name}</h4>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Recipes */}
      <section className="home-trending">
        <h3>Trending Recipes</h3>
        <div className="trending-container horizontal-scroll">
          {loading
            ? [...Array(6)].map((_, idx) => (
                <div className="trending-card recipe-card shimmer" key={idx}>
                  <div className="shimmer-img"></div>
                  <div className="shimmer-text title"></div>
                  <div className="shimmer-text mood"></div>
                </div>
              ))
            : featuredRecipes.length > 0
            ? featuredRecipes.map((recipe) => (
                <div
                  className="trending-card recipe-card fade-in"
                  key={recipe._id}
                >
                  <img src={recipe.img} alt={recipe.name} />

<h4>{recipe.name}</h4>
<p>{recipe.mood || "Tasty recipe"}</p>
                </div>
              ))
            : <p>No trending recipes available.</p>}
        </div>
      </section>

      {/* CHATBOT */}
      <section className="home-chatbot">
        <button
          className="chat-toggle-btn"
          onClick={() => setShowChat((prev) => !prev)}
        >
          {showChat ? "Close Chatbot" : "Open Chatbot"}
        </button>

        {showChat && (
          <div className="chat-window">
            <div className="chat-messages">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`chat-message ${
                    msg.from === "user" ? "user-msg" : "bot-msg"
                  }`}
                >
                  {msg.text.split("\n").map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
            <div className="chat-input">
              <input
                type="text"
                placeholder="Ask me about recipes..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button onClick={sendMessage}>Send</button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Discover;