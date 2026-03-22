//models/Recipe.js

const mongoose = require("mongoose");

const recipeSchema = new mongoose.Schema({
  name: String,
  ingredients: [String],
  instructions: String,
  mood: String,
  cuisine: String,

  image: String,   // ⭐ add this

  favoritedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

module.exports = mongoose.model("Recipe", recipeSchema);