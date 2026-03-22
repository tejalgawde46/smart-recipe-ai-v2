const express = require("express");
const router = express.Router();
const Recipe = require("../models/Recipe");

router.get("/find-leftover", async (req, res) => {

try {

    const { ingredients } = req.query;

    if (!ingredients) {
        return res.status(400).json({ message: "Provide ingredients" });
    }

    const ingredientsArray = ingredients
        .split(/[ ,]+/)
        .map(i => i.trim().toLowerCase());

    const recipes = await Recipe.find();

    const scoredRecipes = recipes.map(recipe => {

        const recipeIngredients = recipe.ingredients.map(i => i.toLowerCase());

        let matchCount = 0;

        ingredientsArray.forEach(ingredient => {

            if (recipeIngredients.some(r => r.includes(ingredient))) {
                matchCount++;
            }

        });

        return {
            ...recipe.toObject(),
            matchCount
        };

    });

    const filtered = scoredRecipes
        .filter(r => r.matchCount > 0)
        .sort((a, b) => b.matchCount - a.matchCount);

    res.json(filtered);

} catch (err) {

    res.status(500).json({ message: err.message });

}

});

module.exports = router;