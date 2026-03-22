//server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// Models
const Recipe = require("./models/Recipe");
const User = require("./models/User");

// Middleware
const { protect } = require("./controllers/middleware/authMiddleware");

// Routes
const recipeRoutes = require("./Routes/recipeRoutes");
const aiRoutes = require("./Routes/aiRoutes");
const nutritionRoutes = require("./Routes/nutritionRoutes");
const mealPlannerRoutes = require("./Routes/mealPlannerRoutes");
const trendingRoutes = require("./Routes/trendingRoutes");
const voiceRoutes = require("./Routes/voiceRoutes");
const recommendationRoutes = require("./Routes/recommendationRoutes");
const similarRecipeRoutes = require("./Routes/similarRecipeRoutes");
const cuisineRoutes = require("./Routes/cuisineRoutes");
const analyticsRoutes = require("./Routes/analyticsRoutes");
const groceryRoutes = require("./Routes/groceryRoutes");
const leftoverRoutes = require("./Routes/leftoverRoutes");
const authRoutes = require("./Routes/auth");
const favoriteRoutes = require("./Routes/favouriteRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --------------------
// API Routes
// --------------------
app.use("/api/auth", authRoutes);
app.use("/api/recipes", recipeRoutes);      // Main recipe routes
app.use("/api/favorites", favoriteRoutes);   // Favorites (protected)
app.use("/api/ai", aiRoutes);
app.use("/api/nutrition", nutritionRoutes);
app.use("/api/meal-planner", mealPlannerRoutes);
app.use("/api/trending", trendingRoutes);
app.use("/api/voice", voiceRoutes);
app.use("/api/recommend", recommendationRoutes);
app.use("/api/similar-recipes", similarRecipeRoutes);
app.use("/api/cuisine", cuisineRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/grocery", groceryRoutes);
app.use("/api/leftover", leftoverRoutes);

// --------------------
// Root Route (for testing)
// --------------------
app.get("/", (req, res) => {
  res.send("Smart Recipe AI Backend Running 🚀");
});

// --------------------
// Analytics Endpoints
// --------------------

// Top searched recipes (assumes Recipe has searchCount field)
app.get("/api/analytics/top-searched", async (req, res) => {
  try {
    const topRecipes = await Recipe.find().sort({ searchCount: -1 }).limit(10);
    res.json(topRecipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Most favorited recipes
app.get("/api/analytics/most-favorited", async (req, res) => {
  try {
    const recipes = await Recipe.aggregate([
      { $project: { name: 1, favoritedBy: 1, count: { $size: { $ifNull: ["$favoritedBy", []] } } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    res.json(recipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// --------------------
// MongoDB Connection
// --------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

// --------------------
// Start Server
// --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));