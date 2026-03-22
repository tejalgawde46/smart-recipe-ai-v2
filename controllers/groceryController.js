const Recipe = require("../models/Recipe");

exports.generateGroceryList = async (req, res) => {

    try {

        const { mealPlan } = req.body;

        if (!mealPlan) {
            return res.status(400).json({
                message: "Meal plan is required"
            });
        }

        const grocerySet = new Set();

        for (const day in mealPlan) {

            const meals = mealPlan[day];

            for (const mealType in meals) {

                const recipeName = meals[mealType];

                const recipe = await Recipe.findOne({ name: recipeName });

                if (recipe) {

                    recipe.ingredients.forEach(ingredient => {
                        grocerySet.add(ingredient.toLowerCase());
                    });

                }

            }

        }

        const groceryList = Array.from(grocerySet);

        res.json({
            message: "Grocery list generated",
            totalItems: groceryList.length,
            groceryList
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to generate grocery list"
        });

    }

};