const Recipe = require("../models/Recipe");

// Get all available cuisines
exports.getAllCuisines = async (req, res) => {

    try {

        const cuisines = await Recipe.distinct("cuisine");

        res.json({
            message: "Available cuisines",
            total: cuisines.length,
            cuisines
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to fetch cuisines"
        });

    }

};


// Get recipes by cuisine
exports.getRecipesByCuisine = async (req, res) => {

    try {

        const { cuisine } = req.params;

        const recipes = await Recipe.find({
            cuisine: cuisine
        });

        res.json({
            message: "Recipes by cuisine",
            cuisine,
            results: recipes.length,
            recipes
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to fetch recipes"
        });

    }

};