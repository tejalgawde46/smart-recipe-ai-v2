const Recipe = require("../models/Recipe");

exports.getAnalytics = async (req, res) => {
  try {
    const recipes = await Recipe.find(); // <- make sure this is defined

    if (!recipes || recipes.length === 0) {
      return res.json({
        message: "No recipes found",
        totalRecipes: 0,
        mostUsedIngredient: null,
        topCuisine: null,
        averageCalories: 0,
      });
    }

    const totalRecipes = recipes.length;

    // Collect ingredient counts
    const ingredientCount = {};
    recipes.forEach(recipe => {
      recipe.ingredients.forEach(ingredient => {
        const key = ingredient.toLowerCase();
        ingredientCount[key] = (ingredientCount[key] || 0) + 1;
      });
    });

    // Most used ingredient
    let mostUsedIngredient = null;
    let maxCount = 0;
    for (let ingredient in ingredientCount) {
      if (ingredientCount[ingredient] > maxCount) {
        maxCount = ingredientCount[ingredient];
        mostUsedIngredient = ingredient;
      }
    }

    // Cuisine count
    const cuisineCount = {};
    recipes.forEach(recipe => {
      const cuisine = recipe.cuisine;
      cuisineCount[cuisine] = (cuisineCount[cuisine] || 0) + 1;
    });

    let topCuisine = null;
    let cuisineMax = 0;
    for (let cuisine in cuisineCount) {
      if (cuisineCount[cuisine] > cuisineMax) {
        cuisineMax = cuisineCount[cuisine];
        topCuisine = cuisine;
      }
    }

    // Average calories (safely handle missing nutrition)
    const recipesWithNutrition = recipes.filter(r => r.nutrition && r.nutrition.calories);
    const totalCalories = recipesWithNutrition.reduce(
      (sum, r) => sum + r.nutrition.calories,
      0
    );
    const averageCalories =
      recipesWithNutrition.length > 0
        ? Math.round(totalCalories / recipesWithNutrition.length)
        : 0;

    res.json({
      message: "Recipe analytics",
      totalRecipes,
      mostUsedIngredient,
      topCuisine,
      averageCalories,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Analytics failed" });
  }
};