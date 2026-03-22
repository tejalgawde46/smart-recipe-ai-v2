const Recipe = require("../models/Recipe");

exports.optimizeByGoal = async (req, res) => {

    try {

        const { type } = req.query;

        let query = {};

        if (type === "high-protein") {
            query = { "nutrition.protein": { $gte: 10 } };
        }

        else if (type === "low-carb") {
            query = { "nutrition.carbs": { $lte: 20 } };
        }

        else if (type === "low-fat") {
            query = { "nutrition.fat": { $lte: 10 } };
        }

        else if (type === "high-energy") {
            query = { "nutrition.calories": { $gte: 400 } };
        }

        const recipes = await Recipe.find(query);

        res.json({
            goal: type,
            results: recipes.length,
            recipes
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Nutrition optimization failed"
        });

    }

};