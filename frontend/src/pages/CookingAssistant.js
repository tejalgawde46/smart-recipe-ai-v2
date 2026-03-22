import React, { useState } from "react";
import axios from "axios";
import "./CookingAssistant.css";

function CookingAssistant() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const askAI = async () => {

    if (!question.trim()) return;

    const userMessage = { type: "user", text: question };
    setMessages((prev) => [...prev, userMessage]);

    try {

      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/ai/ask",
        { question }
      );

      const aiMessage = { type: "ai", text: res.data.answer };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (err) {
      console.error(err);
      alert("Assistant failed");
    } finally {
      setLoading(false);
    }

    setQuestion("");
  };

  return (
    <div className="assistant-page">

      <div className="assistant-container">

        <h1>🍳 Cooking Assistant</h1>
        <p className="assistant-subtitle">
          Ask anything about cooking, ingredients, or recipes
        </p>

        <div className="chat-box">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={
                msg.type === "user"
                  ? "chat-message user"
                  : "chat-message ai"
              }
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="chat-message ai">Thinking...</div>
          )}

        </div>

        <div className="chat-input-area">

          <input
            type="text"
            placeholder="Ask something like 'How to make fluffy omelette?'"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") askAI();
            }}
          />

          <button onClick={askAI}>Ask</button>

        </div>

      </div>

    </div>
  );
}

export default CookingAssistant;