
import { useState } from "react";
import { supabase } from "./supabase";
import "./Chatbot.css";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hello! Welcome to NOVATRIX. I'm your AI assistant. How can I help you today?",
    },
  ]);

  const sendMessage = async (e) => {
    if (e) e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading) return;

    // Display user's message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      // Call Supabase Edge Function named "nova"
      const { data, error } = await supabase.functions.invoke(
        "nova",
        {
          body: {
            message: userMessage,
          },
        }
      );

      // Handle Supabase errors
      if (error) {
        console.error("Supabase chatbot error:", error);

        let errorMessage = error.message || "Unable to connect to the chatbot.";

        // Read detailed error returned by the Edge Function
        if (error.context && typeof error.context.json === "function") {
          try {
            const errorData = await error.context.json();

            console.error("Edge Function response:", errorData);

            if (errorData?.error) {
              errorMessage = errorData.error;
            }
          } catch (parseError) {
            console.error("Could not read error response:", parseError);
          }
        }

        throw new Error(errorMessage);
      }

      // Handle errors returned in the response body
      if (data?.error) {
        console.error("Gemini response error:", data.error);
        throw new Error(data.error);
      }

      // Get Gemini's reply
      const botReply = data?.reply;

      if (!botReply) {
        throw new Error("No response received from Gemini.");
      }

      // Display Gemini's response
      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: botReply,
        },
      ]);

    } catch (error) {
      console.error("NOVATRIX chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "assistant",
          text: `Sorry, ${error.message || "I'm having trouble connecting right now. Please try again."}`,
        },
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">

      {/* Chatbot Toggle Button */}
      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open NOVATRIX chatbot"
        >
          <span>💬</span>
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <div>
              <h3>NOVATRIX AI</h3>
              <p>Online Assistant</p>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          {/* Chat Messages */}
          <div className="chatbot-messages">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender}`}
              >
                {msg.text}
              </div>
            ))}

            {/* Loading Indicator */}
            {loading && (
              <div className="chat-message assistant">
                Thinking...
              </div>
            )}

          </div>

          {/* Message Input */}
          <form
            className="chatbot-input"
            onSubmit={sendMessage}
          >
            <input
              type="text"
              placeholder="Ask NOVATRIX anything..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
            >
              {loading ? "..." : "Send"}
            </button>
          </form>

        </div>
      )}

    </div>
  );
}

export default Chatbot;
