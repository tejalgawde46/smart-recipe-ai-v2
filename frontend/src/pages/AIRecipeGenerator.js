import React, { useState } from "react";
import axios from "axios";
import "./AIRecipeGenerator.css";

function AIRecipeGenerator() {
  const [ingredients, setIngredients] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateRecipe = async () => {
    if (!ingredients.trim()) return;

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/ai/generate-recipe",
        { ingredients }
      );

      setRecipe(res.data.recipe);
    } catch (err) {
      console.error(err);
      alert("AI generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-page">

      <div className="ai-container">

        <h1 className="ai-title">🤖 AI Recipe Generator</h1>

        <p className="ai-subtitle">
          Enter ingredients and let AI create a delicious recipe
        </p>

        <div className="ai-input-section">

          <input
            type="text"
            placeholder="Example: onion, tomato, egg"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            className="ai-input"
            
          />

          <button
            onClick={generateRecipe}
            className="ai-button"
          >
            Generate Recipe
          </button>

        </div>

        {loading && (
          <div className="ai-loading">
            <div className="spinner"></div>
            <p>AI is cooking something amazing...</p>
          </div>
        )}

        {recipe && !loading && (
          <div className="recipe-card">

            <h2>{recipe.name}</h2>

            <div className="recipe-section">
              <h4>Ingredients</h4>
              <ul>
                {recipe.ingredients.map((ing, index) => (
                  <li key={index}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="recipe-section">
              <h4>Instructions</h4>
              <p>{recipe.instructions}</p>
            </div>

            <div className="nutrition-box">
              <h4>Nutrition</h4>
              <p>Calories: {recipe.nutrition.calories}</p>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default AIRecipeGenerator;