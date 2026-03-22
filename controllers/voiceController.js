const Recipe = require("../models/Recipe");

exports.voiceSearch = async (req, res) => {

    try {

        const { query } = req.body;

        if (!query) {
            return res.status(400).json({
                message: "Voice query is required"
            });
        }

        // Words we don't want to treat as ingredients
        const stopWords = [
            "show","me","recipes","recipe","with","and",
            "make","a","the","for","please","give"
        ];

        // Extract useful words (possible ingredients)
        const words = query
            .toLowerCase()
            .split(" ")
            .filter(word => !stopWords.includes(word));

        const recipes = await Recipe.find({
            ingredients: { $in: words }
        });

        res.json({
            message: "Voice search results",
            query,
            extractedIngredients: words,
            results: recipes.length,
            recipes
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Voice search failed"
        });

    }

};