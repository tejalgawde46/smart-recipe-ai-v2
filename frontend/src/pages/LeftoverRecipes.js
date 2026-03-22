import React, { useState } from "react";
import "./LeftoverRecipes.css";

function LeftoverRecipes() {

  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);

  const findRecipes = async () => {

    const formatted = ingredients
      .split(/[ ,]+/)
      .map(i => i.trim())
      .join(",");

    const res = await fetch(
      `http://localhost:5000/api/leftover/find-leftover?ingredients=${formatted}`
    );

    const data = await res.json();

    setRecipes(data);
  };

  return (

    <div className="leftover-page">

      <div className="leftover-container">

        <h1>🥗 Leftover Ingredient Finder</h1>

        <p className="leftover-subtitle">
          Enter ingredients you have and discover recipes you can cook
        </p>

        <div className="leftover-input-area">

          <input
            type="text"
            placeholder="Example: onion tomato egg"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />

          <button onClick={findRecipes}>
            Find Recipes
          </button>

        </div>

        <div className="leftover-results">

          {recipes.map(recipe => (

            <div key={recipe._id} className="leftover-card">

              <h3>{recipe.name}</h3>

              <p>
                <b>Ingredients:</b> {recipe.ingredients.join(", ")}
              </p>

              <p className="match-count">
                Matches: {recipe.matchCount}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default LeftoverRecipes;