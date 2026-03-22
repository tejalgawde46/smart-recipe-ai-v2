// controllers/aiController.js
// 🤖 AI Recipe Generator
exports.generateRecipe = async (req, res) => {
try {

    const { ingredients } = req.body;

    if (!ingredients) {
        return res.status(400).json({
            message: "Please provide ingredients"
        });
    }

    // support comma OR space separated ingredients
    const ingredientArray = ingredients
        .split(/[ ,]+/)
        .map(i => i.trim().toLowerCase())
        .filter(i => i.length > 0);

    // Create recipe name
    const recipeName = ingredientArray
        .map(i => i.charAt(0).toUpperCase() + i.slice(1))
        .join(" ") + " Delight";

    const instructions = `



Wash and prepare the ingredients.


Heat oil in a pan on medium flame.


Add the ingredients: ${ingredientArray.join(", ")}.


Cook while stirring for 5–7 minutes.


Add salt, pepper, and spices to taste.


Cook until the ingredients soften and flavors combine.


Garnish if desired and serve hot.
`;
 const recipe = {

     name: recipeName,

     ingredients: ingredientArray,

     instructions: instructions,

     difficulty: "easy",

     nutrition: {
         calories: 250 + ingredientArray.length * 40,
         protein: ingredientArray.length * 3,
         carbs: ingredientArray.length * 5,
         fat: ingredientArray.length * 2
     }

 };

 res.json({
     aiGenerated: true,
     recipe
 });

} catch (error) {
 console.error(error);

 res.status(500).json({
     message: "AI recipe generation failed"
 });

}


};
// 🍳 AI Cooking Assistant Chatbot
exports.cookingAssistant = async (req, res) => {
try {

    const { question } = req.body;

    if (!question) {
        return res.status(400).json({
            message: "Please ask a cooking question"
        });
    }

    const q = question.toLowerCase();

    let answer = "I'm not sure, but try cooking on medium heat and adjust seasoning.";

    if (q.includes("boil pasta")) {
        answer = "Boil pasta for about 8–10 minutes in salted water until al dente.";
    }

    else if (q.includes("boil egg")) {
        answer = "Boil eggs for 7 minutes for soft and 10–12 minutes for hard boiled.";
    }

    else if (q.includes("substitute butter")) {
        answer = "You can substitute butter with oil, margarine, or ghee depending on the recipe.";
    }

    else if (q.includes("cut onion") || q.includes("chop onion")) {
        answer = "Chill the onion in the fridge and use a sharp knife to reduce tearing.";
    }

    else if (q.includes("burnt food")) {
        answer = "Reduce heat, add a little water or stock, and stir gently to prevent burning.";
    }

    else if (q.includes("cook rice")) {
        answer = "Use a 1:2 ratio of rice to water and simmer for about 15 minutes.";
    }

    else if (q.includes("fry")) {
        answer = "Heat oil to medium-high before adding food and avoid overcrowding the pan.";
    }

    else if (q.includes("healthy")) {
        answer = "Use less oil, add vegetables, and prefer steaming, grilling, or baking.";
    }

    res.json({
        assistant: "Cooking Assistant",
        question,
        answer
    });

} catch (error) {

    console.error(error);

    res.status(500).json({
        message: "Cooking assistant failed"
    });

}

};
