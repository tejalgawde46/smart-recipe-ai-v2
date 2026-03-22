const Recipe = require("../models/Recipe");

exports.getRecommendations = async (req, res) => {

    try {

        const { preference } = req.query;

        let query = {};

        if (preference === "high-protein") {
            query = { "nutrition.protein": { $gte: 15 } };
        }

        else if (preference === "low-carb") {
            query = { "nutrition.carbs": { $lte: 20 } };
        }

        else if (preference === "quick") {
            query = { difficulty: "easy" };
        }

        else if (preference === "healthy") {
            query = { "nutrition.fat": { $lte: 15 } };
        }

        const recipes = await Recipe.find(query);

        res.json({
            message: "Personalized recommendations",
            preference,
            results: recipes.length,
            recipes
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Recommendation system failed"
        });

    }

};