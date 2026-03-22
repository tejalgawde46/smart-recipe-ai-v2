import React, { useState } from "react";
import "./RecipeModal.css";

function RecipeModal({ recipe, onClose }) {
  const [chatInput, setChatInput] = useState("");
  const [chatLog, setChatLog] = useState([]);

  // Fake nutrition data (replace with API later)
  const nutrition = recipe.nutrition || {
    calories: 250,
    protein: "10g",
    carbs: "30g",
    fat: "12g",
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    // Simulate a smart response (you can integrate AI later)
    const userMessage = { sender: "user", text: chatInput };
    const botMessage = {
      sender: "bot",
      text: `I see you asked about "${chatInput}". Here's a tip: Try using fresh ingredients for best taste!`,
    };

    setChatLog((prev) => [...prev, userMessage, botMessage]);
    setChatInput("");
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>
        <h2>{recipe.name}</h2>
        {recipe.image && (
          <img src={recipe.image} alt={recipe.name} className="modal-img" />
        )}
        {recipe.mood && <p><strong>Mood:</strong> {recipe.mood}</p>}
        <p>
          <strong>Ingredients:</strong> {recipe.ingredients.join(", ")}
        </p>
        {recipe.instructions && (
          <p>
            <strong>Instructions:</strong> {recipe.instructions}
          </p>
        )}

        {/* Nutrition Section */}
        <div className="nutrition-section">
          <h3>Nutrition Info (per serving)</h3>
          <ul>
            <li><strong>Calories:</strong> {nutrition.calories}</li>
            <li><strong>Protein:</strong> {nutrition.protein}</li>
            <li><strong>Carbs:</strong> {nutrition.carbs}</li>
            <li><strong>Fat:</strong> {nutrition.fat}</li>
          </ul>
        </div>

        {/* Chatbot Section */}
        <div className="chat-section">
          <h3>Ask Recipe Tips</h3>
          <div className="chat-log">
            {chatLog.map((msg, idx) => (
              <div
                key={idx}
                className={msg.sender === "user" ? "chat-user" : "chat-bot"}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleChatSubmit} className="chat-form">
            <input
              type="text"
              placeholder="Ask something about the recipe..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;