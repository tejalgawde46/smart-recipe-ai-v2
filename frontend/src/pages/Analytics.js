import React, { useEffect, useState } from "react";
import AnalyticsCard from "../components/AnalyticsCard"; // Adjust path
import axios from "axios";
import "./Analytics.css";

function Analytics() {
  const [topRecipes, setTopRecipes] = useState([]);
  const [mostFavorited, setMostFavorited] = useState([]);

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        // Fetch top searched recipes
        const searchRes = await axios.get("/api/analytics/top-searched");
        setTopRecipes(searchRes.data);

        // Fetch most favorited recipes
        const favRes = await axios.get("/api/analytics/most-favorited");
        setMostFavorited(favRes.data);
      } catch (err) {
        console.error("Error fetching analytics:", err);
      }
    }
    fetchAnalytics();
  }, []);

  return (
    <div className="analytics-page">
      <div className="analytics-hero">
        <h1>📊 Smart Kitchen Dashboard</h1>
        <p>Track your recipe performance and favorite trends!</p>
      </div>

      {/* Big Recipe Analysis Card */}
      <div className="main-analytics-card">
        <AnalyticsCard />
      </div>

      <div className="analytics-sections">
        {/* Top Searched Recipes */}
        <div className="analytics-section">
          <h2>🔍 Top Searched Recipes</h2>
          {topRecipes.length === 0 ? (
            <p className="placeholder-text">No data yet. Start exploring recipes!</p>
          ) : (
            <ul>
              {topRecipes.map((recipe) => (
                <li key={recipe._id}>
                  {recipe.name} - {recipe.searchCount || 0} searches
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Most Favorited Recipes */}
        <div className="analytics-section">
          <h2>❤️ Most Favorited Recipes</h2>
          {mostFavorited.length === 0 ? (
            <p className="placeholder-text">No favorites yet. Encourage users to favorite recipes!</p>
          ) : (
            <ul>
              {mostFavorited.map((recipe) => (
                <li key={recipe._id}>
                  {recipe.name} - {recipe.favoritedBy?.length || 0} favorites
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Analytics;