import { useState } from "react";
import api from "../services/api";

function ChatBox() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) {
      alert("Please enter a message.");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/chat", {
        message,
      });

      setResponse(res.data.response);
    } catch (error) {
      console.error(error);
      alert("Unable to contact AI.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        marginTop: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        background: "#fff",
      }}
    >
      <h2>🤖 AI Assistant</h2>

      <textarea
        rows="5"
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "6px",
          resize: "vertical",
        }}
        placeholder="Examples:
• Summarize interaction
• Generate follow up
• Show profile Dr Rao
• Log interaction"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />
      <br />

      <button
        onClick={handleSend}
        disabled={loading}
      >
        {loading ? "Thinking..." : "Send"}
      </button>

      <br />
      <br />

      <h3>AI Response</h3>

      <div
        style={{
          background: "#eef5ff",
          padding: "15px",
          borderRadius: "8px",
          minHeight: "120px",
          whiteSpace: "pre-wrap",
        }}
      >
        {response || "The AI response will appear here."}
      </div>
    </div>
  );
}

export default ChatBox;