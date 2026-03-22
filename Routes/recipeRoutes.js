// Routes/recipeRoutes.js

const express = require("express");
const mongoose = require("mongoose");
const Recipe = require("../models/Recipe");
const { protect } = require("../controllers/middleware/authMiddleware");
const router = express.Router();

console.log("Recipe routes loaded");

// ==========================
// DEBUG: Log all incoming paths
// ==========================
router.use((req, res, next) => {
  console.log("REQ PATH:", req.path, "| METHOD:", req.method);
  next();
});

// ==========================
// 0️⃣ SEARCH RECIPES (name, cuisine, mood)
// GET /api/recipes/search-all?query=pasta
// ==========================
router.get("/search-all", async (req, res) => {
  try {
    const query = req.query.query;
    if (!query)
      return res.status(400).json({ message: "Provide query like ?query=pasta" });

    const recipes = await Recipe.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { cuisine: { $regex: query, $options: "i" } },
        { mood: { $regex: query, $options: "i" } },
        { ingredients: { $elemMatch: { $regex: query, $options: "i" } } },
      ],
    });

    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// 1️⃣ SEARCH BY SINGLE INGREDIENT
// GET /api/recipes/search?ingredient=masala
// ==========================
router.get("/search", async (req, res) => {
  try {
    const ingredient = req.query.ingredient;
    if (!ingredient)
      return res
        .status(400)
        .json({ message: "Please provide ingredient like ?ingredient=masala" });

    const recipes = await Recipe.find({
      ingredients: { $regex: ingredient, $options: "i" },
    });

    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// 2️⃣ SEARCH BY MULTIPLE INGREDIENTS
// GET /api/recipes/find?ingredients=onion,tomato
// ==========================
router.get("/find", async (req, res) => {
  try {
    const ingredients = req.query.ingredients;
    if (!ingredients)
      return res
        .status(400)
        .json({ message: "Provide ingredients like ?ingredients=onion,tomato" });

    const searchIngredients = ingredients
      .toLowerCase()
      .split(/[ ,]+/)
      .map((i) => i.trim());

    const recipes = await Recipe.find();

    const rankedRecipes = recipes
      .map((recipe) => {
        const recipeIngredients = recipe.ingredients.map((i) => i.toLowerCase());
        let score = 0;
        searchIngredients.forEach((ing) => {
          if (recipeIngredients.includes(ing)) score++;
        });
        return { ...recipe.toObject(), matchScore: score };
      })
      .filter((r) => r.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    res.json(rankedRecipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// 3️⃣ GET ALL RECIPES
// GET /api/recipes/
// ==========================
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// 4️⃣ GET RECIPE BY ID
// GET /api/recipes/:id
// ==========================
router.get("/:id", async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid recipe ID" });

  try {
    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.post("/", async (req, res) => {
  try {

    const { name, ingredients, instructions, mood, cuisine } = req.body;

    const image = `https://source.unsplash.com/600x400/?food,${name}`;

    const recipe = new Recipe({
      name,
      ingredients,
      instructions,
      mood,
      cuisine,
      image
    });

    await recipe.save();

    res.json(recipe);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creating recipe" });
  }
});

// ==========================
// 5️⃣ CREATE NEW RECIPE
// POST /api/recipes/
// ==========================
router.post("/", async (req, res) => {
  const recipe = new Recipe(req.body);
  try {
    const newRecipe = await recipe.save();
    res.status(201).json(newRecipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ==========================
// 6️⃣ UPDATE RECIPE
// PUT /api/recipes/:id
// ==========================
router.put("/:id", async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid recipe ID" });

  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedRecipe) return res.status(404).json({ message: "Recipe not found" });
    res.json(updatedRecipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ==========================
// 7️⃣ DELETE RECIPE
// DELETE /api/recipes/:id
// ==========================
router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(400).json({ message: "Invalid recipe ID" });

  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(id);
    if (!deletedRecipe) return res.status(404).json({ message: "Recipe not found" });
    res.json({ message: "Recipe deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ==========================
// 8️⃣ FAVORITE TOGGLE (Protected)
// POST /api/recipes/:id/favorite
// ==========================
router.post("/:id/favorite", protect, async (req, res) => {
  const recipeId = req.params.id;
  const userId = req.user._id;

  try {
    const recipe = await Recipe.findById(recipeId);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    if (!recipe.favoritedBy) recipe.favoritedBy = [];

    const index = recipe.favoritedBy.indexOf(userId.toString());

    if (index === -1) {
      recipe.favoritedBy.push(userId);
    } else {
      recipe.favoritedBy.splice(index, 1);
    }

    await recipe.save();
    res.json({ message: "Favorite updated", favoritedBy: recipe.favoritedBy });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {

  try {

    const recipe = await Recipe.findById(req.params.id);

    res.json(recipe);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

});

module.exports = router;