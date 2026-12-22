
import { useState, useEffect, useRef } from "react";
import { supabase } from "./supabase";
import "./Chatbot.css";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hello! Welcome to NOVATRIX. I'm your AI assistant. How can I help you today?",
    },
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("nova", {
        body: { message: userMessage },
      });

      if (error) {
        let errorMessage =
          error.message || "Unable to connect to the chatbot.";

        if (error.context && typeof error.context.json === "function") {
          try {
            const errorData = await error.context.json();
            if (errorData?.error) errorMessage = errorData.error;
          } catch {
            // Keep the original error message.
          }
        }

        throw new Error(errorMessage);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      if (!data?.reply) {
        throw new Error("No response received. Please try again.");
      }

      setMessages((prev) => [
        ...prev,
        { sender: "assistant", text: data.reply },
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
      {!isOpen && (
        <button
          className="chatbot-toggle"
          onClick={() => setIsOpen(true)}
          aria-label="Open NOVATRIX AI assistant"
          title="Chat with NOVATRIX AI"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 11.5h.01M12 11.5h.01M16 11.5h.01"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}

      {isOpen && (
        <section
          className="chatbot-window"
          aria-label="NOVATRIX AI chat"
        >
          <header className="chatbot-header">
            <div className="chatbot-brand">
              <div className="chatbot-logo">N.</div>

              <div className="chatbot-brand-info">
                <h3>NOVATRIX AI</h3>
                <div className="chatbot-status">
                  <span className="status-dot"></span>
                  <span>AI Assistant</span>
                </div>
              </div>
            </div>

            <button
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </header>

          <div className="chatbot-welcome">
            <span className="welcome-label">WELCOME TO NOVATRIX</span>
            <h4>How can we help you?</h4>
            <p>
              Ask us about our technology services and solutions.
            </p>
          </div>

          <div className="chatbot-messages" aria-live="polite">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender}`}
              >
                {msg.sender === "assistant" && (
                  <span className="message-avatar">N.</span>
                )}

                <div className="message-content">
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-message assistant">
                <span className="message-avatar">N.</span>
                <div className="message-content typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={loading}
              aria-label="Your message"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              aria-label="Send message"
              title="Send message"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 12 20 4l-5 16-3.5-7.5L4 12Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="m11.5 12.5 4-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </form>

          <div className="chatbot-footer">
            Powered by NOVATRIX AI
          </div>
        </section>
      )}
    </div>
  );
}

export default Chatbot;
