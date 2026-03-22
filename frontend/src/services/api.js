// src/api.js
const API_BASE = "http://localhost:5000/api/recipes";

// Get all recipes
export const getAllRecipes = async () => {
  const res = await fetch(`${API_BASE}/`);
  return res.json();
};

// Search recipes by single ingredient
export const searchRecipes = async (ingredient) => {
  const res = await fetch(
    `${API_BASE}/search?ingredient=${encodeURIComponent(ingredient)}`
  );
  return res.json();
};

// Find recipes by multiple ingredients (comma-separated)
export const findRecipes = async (ingredientsArray) => {
  const query = ingredientsArray.join(",");
  const res = await fetch(`${API_BASE}/find?ingredients=${encodeURIComponent(query)}`);
  return res.json();
};

// Get recipe by ID
export const getRecipeById = async (id) => {
  const res = await fetch(`${API_BASE}/${id}`);
  return res.json();
};

// Get trending recipes
export const getTrendingRecipes = async () => {
  const res = await fetch("http://localhost:5000/api/trending");
  return res.json();
};