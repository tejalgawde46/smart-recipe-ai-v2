import React, { useState, useEffect } from "react";
import "./Grocery.css";
export default function Grocery({ user }) {
  const [item, setItem] = useState("");
  const [groceryList, setGroceryList] = useState([]);

  // Load saved list from localStorage on mount
  useEffect(() => {
    const savedList = localStorage.getItem("groceryList");
    if (savedList) setGroceryList(JSON.parse(savedList));
  }, []);

  // Save list to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("groceryList", JSON.stringify(groceryList));
  }, [groceryList]);

  // Add new item
  const handleAdd = () => {
    if (!item.trim()) return; // ignore empty
    setGroceryList([...groceryList, item.trim()]);
    setItem("");
  };

  // Remove item
  const handleRemove = (index) => {
    const newList = groceryList.filter((_, i) => i !== index);
    setGroceryList(newList);
  };

  // Clear all
  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the list?")) {
      setGroceryList([]);
    }
  };

  return (
  <div className="grocery-page">
    <div className="grocery-container">

      <h1>🛒 Grocery List Generator</h1>
      <p>Add groceries and manage your shopping list easily.</p>

      <p>Total items: {groceryList.length}</p>

      <div className="grocery-input">
        <input
  type="text"
  placeholder="Enter grocery item..."
  value={item}
  onChange={(e) => setItem(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  }}
/>

        <button onClick={handleAdd}>
          Add
        </button>
      </div>

      {groceryList.length === 0 ? (
        <p style={{textAlign:"center", fontSize:"18px"}}>
🛒 Your grocery list is empty
</p>
      ) : (
        <ul className="grocery-list">
          {groceryList.map((g, index) => (
            <li key={index} className="grocery-item">
              {g}

              <button onClick={() => handleRemove(index)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {groceryList.length > 0 && (
        <button
          className="clear-btn"
          onClick={handleClear}
        >
          Clear All
        </button>
      )}

    </div>
  </div>
);
}