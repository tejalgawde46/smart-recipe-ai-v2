const Recipe = require("../models/Recipe");


// 📅 Generate Weekly Meal Plan
exports.generateMealPlan = async (req, res) => {

    try {

        const recipes = await Recipe.find();

        if (recipes.length === 0) {
            return res.json({
                message: "No recipes available"
            });
        }

        const days = [
            "Monday","Tuesday","Wednesday",
            "Thursday","Friday","Saturday","Sunday"
        ];

        const randomRecipe = () =>
            recipes[Math.floor(Math.random() * recipes.length)];

        const mealPlan = {};

        days.forEach(day => {

            mealPlan[day] = {
                breakfast: randomRecipe(),
                lunch: randomRecipe(),
                dinner: randomRecipe()
            };

        });

        res.json({
            message: "Weekly Meal Plan Generated",
            mealPlan
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Meal planner failed"
        });

    }

};



// 🛒 Generate Grocery List
exports.generateGroceryList = async (req, res) => {

    try {

        const recipes = await Recipe.find();

        if (recipes.length === 0) {
            return res.json({
                message: "No recipes found"
            });
        }

        let ingredients = [];

        recipes.forEach(recipe => {

            recipe.ingredients.forEach(item => {

                ingredients.push(item.toLowerCase());

            });

        });

        // Remove duplicates
        const groceryList = [...new Set(ingredients)];

        res.json({
            message: "Grocery list generated",
            totalItems: groceryList.length,
            groceryList
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Grocery list generation failed"
        });

    }

};