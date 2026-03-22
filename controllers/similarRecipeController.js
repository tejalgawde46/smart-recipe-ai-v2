const Recipe = require("../models/Recipe");

exports.getSimilarRecipes = async (req, res) => {

    try {

        const { id } = req.params;

        const recipe = await Recipe.findById(id);

        if (!recipe) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        const ingredients = recipe.ingredients;

        const similarRecipes = await Recipe.find({
            _id: { $ne: id },
            $or: [
                { cuisine: recipe.cuisine },
                { ingredients: { $in: ingredients } }
            ]
        }).limit(5);

        res.json({
            message: "Similar recipes",
            baseRecipe: recipe.name,
            results: similarRecipes.length,
            recipes: similarRecipes
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to get similar recipes"
        });

    }

};