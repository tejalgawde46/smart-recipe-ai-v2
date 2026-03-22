//components/RecipeCard.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RecipeCard({ recipe }) {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [isFavorited, setIsFavorited] = useState(
    recipe.favoritedBy?.includes(user?._id)
  );

  const [count, setCount] = useState(
    recipe.favoritedBy?.length || 0
  );

  const handleFavorite = async (e) => {

  e.stopPropagation();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {

      const res = await fetch(
        `http://localhost:5000/api/favorites/${recipe._id}/favorite`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.ok) {

        setIsFavorited(!isFavorited);

        if (!isFavorited) {
          setCount(count + 1);
        } else {
          setCount(count - 1);
        }

      }

    } catch (err) {
      console.error(err);
    }

  };

  return (

    <div
  className="recipe-card"
  onClick={() => {
    console.log("CARD CLICKED", recipe._id);
    navigate(`/recipe/${recipe._id}`);
  }}
>

      <img
        src={`https://picsum.photos/300/200?random=${recipe._id}`}
        alt="recipe"
      />

      <h3>{recipe.name}</h3>

      <p>Mood: {recipe.mood}</p>

      <p>
        <strong>Ingredients:</strong> {recipe.ingredients?.join(", ")}
      </p>

      <button onClick={handleFavorite} className="favorite-btn">

        {isFavorited ? "💖" : "🤍"} {count}

      </button>

    </div>

  );
}