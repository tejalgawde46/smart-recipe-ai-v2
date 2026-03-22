import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../App.css";
import AnalyticsCard from "../components/AnalyticsCard";
import { useNavigate } from "react-router-dom";

function Home({ user }) {
  // ------------------ State ------------------ //
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [aiIngredients, setAiIngredients] = useState("");
  const [aiRecipe, setAiRecipe] = useState(null);

  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [assistantAnswer, setAssistantAnswer] = useState("");

  const [leftoverInput, setLeftoverInput] = useState("");
  const [leftoverResults, setLeftoverResults] = useState([]);

  const [weeklyPlan, setWeeklyPlan] = useState(null);
  const [groceryList, setGroceryList] = useState([]);

  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const navigate = useNavigate();

  // ------------------ Quick Categories ------------------ //
  const categories = [
    { name: "Vegetarian", query: "vegetables" },
    { name: "Chicken", query: "chicken" },
    { name: "Egg Recipes", query: "eggs" },
    { name: "Pasta", query: "pasta" },
  ];

  // ------------------ Effects ------------------ //
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/recipes");
        setFeaturedRecipes(res.data.slice(0, 6));
      } catch (err) {
        console.error(err);
        setFeaturedRecipes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  // ------------------ Handlers ------------------ //
  const toggleFavorite = async (recipeId) => {
    if (!user) return alert("Please login to favorite recipes");
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(
        `http://localhost:5000/api/recipes/${recipeId}/favorite`,
        { method: "POST", headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      setFeaturedRecipes((prev) =>
        prev.map((r) =>
          r._id === recipeId ? { ...r, favoritedBy: data.favoritedBy } : r
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  // AI Recipe Generator
  const handleGenerateRecipe = async () => {
    if (!aiIngredients) return;
    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/generate-recipe",
        { ingredients: aiIngredients }
      );
      setAiRecipe(res.data.recipe);
    } catch (err) {
      console.error(err);
    }
  };

  // AI Cooking Assistant
  const handleAskAssistant = async () => {
    if (!assistantQuestion) return;
    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/ask",
        { question: assistantQuestion }
      );
      setAssistantAnswer(res.data.answer);
    } catch (err) {
      console.error(err);
    }
  };

  // Leftover Finder
  const handleFindLeftover = async () => {
    if (!leftoverInput) return;
    try {
      const query = encodeURIComponent(leftoverInput.split(/[ ,]+/).join(","));
      const res = await axios.get(
        `http://localhost:5000/api/leftover/find-leftover?ingredients=${query}`
      );
      setLeftoverResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Weekly Meal Planner
  const handleGenerateMealPlan = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/meal-planner/weekly"
      );
      setWeeklyPlan(res.data.mealPlan);
    } catch (err) {
      console.error(err);
    }
  };

  // Grocery List Generator
  const handleGenerateGroceryList = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/meal-planner/grocery-list"
      );
      setGroceryList(res.data.groceryList);
    } catch (err) {
      console.error(err);
    }
  };

  // Chatbot
  const sendMessage = async () => {
    if (!chatInput.trim()) return;
    const userMessage = { from: "user", text: chatInput };
    setChatMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/recipes?search=${encodeURIComponent(chatInput)}`
      );
      const recipes = res.data;
      const botText =
        recipes.length > 0
          ? "I found these recipes for you:\n" +
            recipes.map((r) => `- ${r.name} (${r.mood || "Tasty"})`).join("\n")
          : "Sorry, I couldn't find any recipes matching your query. Try another ingredient or mood!";
      const botResponse = { from: "bot", text: botText };
      setChatMessages((prev) => [...prev, botResponse]);
    } catch (err) {
      console.error(err);
      const botResponse = {
        from: "bot",
        text: "Oops! Something went wrong. Try again later.",
      };
      setChatMessages((prev) => [...prev, botResponse]);
    }

    setChatInput("");
  };

  // ------------------ JSX ------------------ //
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="home-hero App-header">
        <h2>Welcome to Smart Recipe AI!</h2>
        <p>
          Discover amazing recipes tailored to your ingredients and mood.
          Explore, create, and get inspired in the kitchen!
        </p>

        
        <Link to="/discover">
          <button>Explore Recipes</button>
        </Link>
      </section>

      

      {/* Quick Categories */}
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

      {/* Featured Recipes */}
      <section className="home-featured">
        <h3>Featured Recipes</h3>
        <div className="featured-container horizontal-scroll">
          {loading
            ? [...Array(6)].map((_, idx) => (
                <div className="featured-card recipe-card shimmer" key={idx}>
                  <div className="shimmer-img"></div>
                  <div className="shimmer-text title"></div>
                  <div className="shimmer-text mood"></div>
                </div>
              ))
            : featuredRecipes.length > 0
            ? featuredRecipes.map((recipe) => (
                <div
  className="featured-card recipe-card fade-in"
  key={recipe._id}
  onClick={() => navigate(`/recipe/${recipe._id}`)}
  style={{ cursor: "pointer" }}
>
                 <img src={recipe.img} alt={recipe.name} />
                  <h4>{recipe.name}</h4>
                  {recipe.mood && (
                    <p>
                      <strong>Mood:</strong> {recipe.mood}
                    </p>
                  )}
                  {recipe.ingredients && (
                    <p>
                      <strong>Ingredients:</strong>{" "}
                      {recipe.ingredients.join(", ")}
                    </p>
                  )}
                  <button onClick={() => toggleFavorite(recipe._id)}>
                    {recipe.favoritedBy?.includes(user?._id)
                      ? "Unfavorite"
                      : "Favorite"}
                  </button>
                </div>
              ))
            : <p>No featured recipes available.</p>}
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
  onClick={() => navigate(`/recipe/${recipe._id}`)}
  style={{ cursor: "pointer" }}
>
                  <img src={recipe.img} alt={recipe.name} />

<h4>{recipe.name}</h4>
<p>{recipe.mood || "Tasty recipe"}</p>
                </div>
              ))
            : <p>No trending recipes available.</p>}
        </div>
      </section>

      {/* Smart Kitchen Tools */}
      <section className="home-ai-tools">
        <h3>Smart Kitchen Tools</h3>
        <div className="ai-tools-grid">
          {/* AI Recipe Generator */}
          <div className="ai-tool-card">
            <h4>AI Recipe Generator</h4>
            <input
              type="text"
              placeholder="Enter ingredients (comma separated)"
              value={aiIngredients}
              onChange={(e) => setAiIngredients(e.target.value)}
            />
            <button onClick={handleGenerateRecipe}>Generate Recipe</button>
            {aiRecipe && (
              <div className="ai-result">
                <h5>{aiRecipe.name}</h5>
                <p>
                  <strong>Ingredients:</strong>{" "}
                  {aiRecipe.ingredients.join(", ")}
                </p>
                <p>
                  <strong>Instructions:</strong> {aiRecipe.instructions}
                </p>
              </div>
            )}
          </div>

          {/* AI Cooking Assistant */}
          <div className="ai-tool-card">
            <h4>AI Cooking Assistant</h4>
            <input
              type="text"
              placeholder="Ask a cooking question"
              value={assistantQuestion}
              onChange={(e) => setAssistantQuestion(e.target.value)}
            />
            <button onClick={handleAskAssistant}>Ask</button>
            {assistantAnswer && (
              <div className="ai-result">{assistantAnswer}</div>
            )}
          </div>

          {/* Leftover Ingredient Finder */}
          <div className="ai-tool-card">
            <h4>Leftover Ingredient Finder</h4>
            <input
              type="text"
              placeholder="Enter leftover ingredients"
              value={leftoverInput}
              onChange={(e) => setLeftoverInput(e.target.value)}
            />
            <button onClick={handleFindLeftover}>Find Recipes</button>
            {leftoverResults.length > 0 && (
              <div className="ai-result">
                {leftoverResults.map((r) => (
                  <p key={r._id}>{r.name}</p>
                ))}
              </div>
            )}
          </div>

          {/* Weekly Meal Planner */}
          <div className="ai-tool-card">
            <h4>Weekly Meal Planner</h4>
            <p>Generate your weekly meal plan.</p>
            <button onClick={handleGenerateMealPlan}>Generate Meal Plan</button>
            {weeklyPlan && (
              <div className="ai-result">
                {Object.entries(weeklyPlan).map(([day, meals]) => (
                  <div key={day}>
                    <strong>{day}:</strong> Breakfast: {meals.breakfast.name},
                    Lunch: {meals.lunch.name}, Dinner: {meals.dinner.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Grocery List Generator */}
          <div className="ai-tool-card">
            <h4>Grocery List Generator</h4>
            <p>Create a grocery list from your recipes automatically.</p>
            <button onClick={handleGenerateGroceryList}>
              Generate Grocery List
            </button>
            {groceryList.length > 0 && (
              <div className="ai-result">
                <h5>Grocery List ({groceryList.length} items):</h5>
                <p>{groceryList.join(", ")}</p>
              </div>
            )}
          </div>
          </div>

          {/* Analytics Card */}
<div className="home-analytics-container">
  <AnalyticsCard />
</div>
      </section>

      {/* Chatbot */}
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

export default Home;