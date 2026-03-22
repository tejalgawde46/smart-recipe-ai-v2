import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./recipeDetail.css";

export default function RecipeDetail() {

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);

  useEffect(() => {

    const fetchRecipe = async () => {

      try{
        const res = await fetch(`http://localhost:5000/api/recipes/${id}`);
        const data = await res.json();
        setRecipe(data);
      }catch(err){
        console.error(err);
      }

    };

    fetchRecipe();

  }, [id]);


  if (!recipe) return <div className="loading">Loading recipe...</div>;


  return (

    <div className="recipe-detail">

      {/* Hero Image */}
      <div className="detail-hero">
        <img
          src={recipe.image || `https://picsum.photos/800/400?random=${recipe._id}`}
          alt={recipe.name}
        />
      </div>

      {/* Content */}
      <div className="detail-container">

        <h1 className="recipe-title">{recipe.name}</h1>

        <div className="recipe-tags">
          {recipe.mood && <span className="tag">Mood: {recipe.mood}</span>}
          {recipe.cuisine && <span className="tag">Cuisine: {recipe.cuisine}</span>}
        </div>

        {/* Ingredients */}
        <div className="ingredients-box">

          <h2>Ingredients</h2>

          <ul>
            {recipe.ingredients?.map((ing, index) => (
              <li key={index}>
                <input type="checkbox"/> {ing}
              </li>
            ))}
          </ul>

        </div>

        {/* Instructions */}
        <div className="instructions-box">

          <h2>Instructions</h2>

          <p>{recipe.instructions}</p>

        </div>

      </div>

    </div>

  );
}