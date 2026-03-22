//Routes/favouriteRoutes.js
const express = require("express");
const router = express.Router();
const Recipe = require("../models/Recipe");
const { protect } = require('../controllers/middleware/authMiddleware');
// Toggle favorite (Protected)
router.post("/:id/favorite", protect, async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    const userId = req.user._id.toString();
    const index = recipe.favoritedBy.indexOf(userId);

    if (index === -1) {
      recipe.favoritedBy.push(userId); // Add favorite
    } else {
      recipe.favoritedBy.splice(index, 1); // Remove favorite
    }

    await recipe.save();
    res.json({ favoritedBy: recipe.favoritedBy });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;