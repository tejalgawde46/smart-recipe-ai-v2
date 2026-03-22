import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AnalyticsCard.css"; // keep CSS separate

function AnalyticsCard({ compact = false }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/analytics");
        setAnalytics(res.data);
      } catch (err) {
        console.error("Failed to fetch analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <p className="loading">Loading analytics...</p>;
  if (!analytics) return <p className="no-data">No analytics available.</p>;

  return (
    <div className={`analytics-card ${compact ? "compact" : ""}`}>
      <h3 className="card-title">📊 Recipe Analytics</h3>
      <div className="card-stats">
        <div className="stat">
          <div className="stat-icon">📋</div>
          <div>
            <span className="label">Total Recipes</span>
            <span className="value">{analytics.totalRecipes}</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">🥦</div>
          <div>
            <span className="label">Most Used Ingredient</span>
            <span className="value">{analytics.mostUsedIngredient}</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">🍕</div>
          <div>
            <span className="label">Top Cuisine</span>
            <span className="value">{analytics.topCuisine}</span>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">🔥</div>
          <div>
            <span className="label">Average Calories</span>
            <span className="value">{analytics.averageCalories}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsCard;