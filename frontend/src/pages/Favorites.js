//Favorits.js
import React, { useEffect, useState } from "react";
import "./favorites.css";

export default function Favorites() {

  const [recipes, setRecipes] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {

    const fetchRecipes = async () => {

      const res = await fetch("http://localhost:5000/api/recipes");

      const data = await res.json();

      const favorites = data.filter(recipe =>
        recipe.favoritedBy?.includes(user?._id)
      );

      setRecipes(favorites);

    };

    fetchRecipes();

  }, []);

  return (

    <div className="favorites-page">

      <h1 className="favorites-title">❤️ My Favorite Recipes</h1>

      {recipes.length === 0 && (
  <p className="no-fav">You haven't saved any recipes yet 🍳</p>
)}

      <div className="favorites-grid">

        {recipes.map(recipe => (

          <div key={recipe._id} className="favorite-card">

            <img
              src={`https://picsum.photos/400/300?random=${recipe._id}`}
              alt="recipe"
            />

            <div className="favorite-content">

              <h3>{recipe.name}</h3>

              <p><b>Mood:</b> {recipe.mood}</p>

              <p className="ingredients">
                {recipe.ingredients?.slice(0,3).join(", ")}...
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}