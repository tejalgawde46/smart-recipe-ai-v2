import React, { useEffect, useState } from "react";

const RecipeList = ({ userToken }) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data));
  }, []);

  const toggleFavorite = async (id) => {
    const res = await fetch(`http://localhost:5000/api/recipes/${id}/favorite`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${userToken}`,
      },
    });
    const updated = await res.json();
    setRecipes((prev) =>
      prev.map((r) =>
        r._id === id ? { ...r, favoritedBy: updated.favoritedBy } : r
      )
    );
  };

  return (
    <div>
      {recipes.map((r) => (
        <div key={r._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{r.name}</h3>
          <p>{r.instructions}</p>
          <button onClick={() => toggleFavorite(r._id)}>
            {r.favoritedBy?.length > 0 ? `❤️ ${r.favoritedBy.length}` : "♡"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default RecipeList;