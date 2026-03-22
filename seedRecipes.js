const mongoose = require("mongoose");
require("dotenv").config();

const recipeSchema = new mongoose.Schema({
  name: String,
  mood: String,
  ingredients: [String],
  cuisine: String,
  img: String,
});

const Recipe = mongoose.model("Recipe", recipeSchema);

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("Connected to MongoDB. Seeding recipes...");

    const recipes = [
      {
        name: "Spaghetti Carbonara",
        mood: "Comfort Food",
        ingredients: ["Spaghetti", "Eggs", "Bacon", "Parmesan", "Pepper"],
        cuisine: "Italian",
        img: "https://i.pinimg.com/originals/34/92/fb/3492fb5dfc76518d1d5aa0bb081cc18a.gif",
      },
      {
        name: "Veggie Stir Fry",
        mood: "Healthy",
        ingredients: ["Broccoli", "Carrot", "Bell Pepper", "Soy Sauce", "Tofu"],
        cuisine: "Asian",
        img: "https://i.pinimg.com/originals/d4/b4/71/d4b471dfb914fa447f032f86c0ca3f3d.gif",
      },
      {
        name: "Chicken Curry",
        mood: "Spicy",
        ingredients: ["Chicken", "Onion", "Tomato", "Garlic", "Spices"],
        cuisine: "Indian",
        img: "https://picsum.photos/300/200?random=3",
      },
      {
        name: "Chocolate Cake",
        mood: "Dessert",
        ingredients: ["Flour", "Cocoa Powder", "Sugar", "Eggs", "Butter"],
        cuisine: "Dessert",
        img: "https://i.pinimg.com/originals/a7/31/f7/a731f7581265ef8eec265681e64cefe5.gif",
      },
      {
        name: "Caesar Salad",
        mood: "Fresh",
        ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar Dressing"],
        cuisine: "Salad",
        img: "https://picsum.photos/300/200?random=5",
      },
      {
        name: "Pancakes",
        mood: "Breakfast",
        ingredients: ["Flour", "Milk", "Eggs", "Sugar", "Butter"],
        cuisine: "American",
        img: "https://i.pinimg.com/originals/5c/4c/ab/5c4cab622b6bc99ff47125d193311ddc.gif",
      },
      {
        name: "Grilled Cheese Sandwich",
        mood: "Snack",
        ingredients: ["Bread", "Cheese", "Butter"],
        cuisine: "American",
        img: "https://picsum.photos/300/200?random=7",
      },
      {
        name: "Tomato Soup",
        mood: "Comfort Food",
        ingredients: ["Tomatoes", "Onion", "Garlic", "Cream", "Herbs"],
        cuisine: "Soup",
        img: "https://picsum.photos/300/200?random=8",
      },
      {
        name: "Beef Tacos",
        mood: "Spicy",
        ingredients: ["Beef", "Taco Shells", "Lettuce", "Cheese", "Salsa"],
        cuisine: "Mexican",
        img: "https://picsum.photos/300/200?random=9",
      },
      {
        name: "Mushroom Risotto",
        mood: "Comfort Food",
        ingredients: ["Rice", "Mushrooms", "Onion", "Parmesan", "Butter"],
        cuisine: "Italian",
        img: "https://picsum.photos/300/200?random=10",
      },
      {
        name: "Fruit Smoothie",
        mood: "Healthy",
        ingredients: ["Banana", "Strawberries", "Yogurt", "Honey"],
        cuisine: "Beverage",
        img: "https://picsum.photos/300/200?random=11",
      },
      {
        name: "Garlic Butter Shrimp",
        mood: "Delicious",
        ingredients: ["Shrimp", "Garlic", "Butter", "Parsley", "Lemon"],
        cuisine: "Seafood",
        img: "https://picsum.photos/300/200?random=12",
      },
      {
        name: "Margherita Pizza",
        mood: "Comfort Food",
        ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Basil"],
        cuisine: "Italian",
        img: "https://picsum.photos/300/200?random=13",
      },
      {
        name: "Chicken Caesar Wrap",
        mood: "Quick Meal",
        ingredients: ["Tortilla", "Chicken", "Lettuce", "Parmesan", "Dressing"],
        cuisine: "Wrap",
        img: "https://picsum.photos/300/200?random=14",
      },
      {
        name: "Veggie Omelette",
        mood: "Breakfast",
        ingredients: ["Eggs", "Spinach", "Bell Pepper", "Onion", "Cheese"],
        cuisine: "Breakfast",
        img: "https://i.pinimg.com/originals/d1/fc/c3/d1fcc33a27f6e09166cc724f9e3c7095.gif",
      },
      {
        name: "Chocolate Brownie",
        mood: "Dessert",
        ingredients: ["Chocolate", "Flour", "Sugar", "Eggs", "Butter"],
        cuisine: "Dessert",
        img: "https://i.pinimg.com/originals/67/ff/9d/67ff9dedad9b09d37c61c44b92317f7d.gif",
      },
      {
        name: "Greek Salad",
        mood: "Fresh",
        ingredients: ["Tomatoes", "Cucumber", "Olives", "Feta Cheese", "Olive Oil"],
        cuisine: "Salad",
        img: "https://picsum.photos/300/200?random=17",
      },
      {
        name: "Butter Chicken",
        mood: "Spicy",
        ingredients: ["Chicken", "Butter", "Cream", "Tomato", "Spices"],
        cuisine: "Indian",
        img: "https://picsum.photos/300/200?random=18",
      },
      {
        name: "Banana Bread",
        mood: "Comfort Food",
        ingredients: ["Banana", "Flour", "Sugar", "Eggs", "Butter"],
        cuisine: "Dessert",
        img: "https://picsum.photos/300/200?random=19",
      },
      {
        name: "Caprese Salad",
        mood: "Fresh",
        ingredients: ["Tomatoes", "Mozzarella", "Basil", "Olive Oil"],
        cuisine: "Salad",
        img: "https://picsum.photos/300/200?random=20",
      },
    ];

    await Recipe.deleteMany({});
    await Recipe.insertMany(recipes);

    console.log("Recipes seeded successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("MongoDB error:", err);
    process.exit(1);
  });