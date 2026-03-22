const Recipe = require("../models/Recipe");

exports.getTrendingRecipes = async (req, res) => {

    try {

        const recipes = await Recipe.find();

        if (recipes.length === 0) {
            return res.json({
                message: "No recipes available"
            });
        }

        const rankedRecipes = recipes.map(recipe => {

            const score =
                recipe.views +
                recipe.ingredients.length * 2 +
                (recipe.nutrition?.protein || 0);

            return {
                name: recipe.name,
                score,
                ingredients: recipe.ingredients,
                cuisine: recipe.cuisine
            };

        });

        rankedRecipes.sort((a, b) => b.score - a.score);

        res.json({
            message: "Trending recipes ranked",
            trending: rankedRecipes.slice(0, 5)
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Trending system failed"
        });

    }

};