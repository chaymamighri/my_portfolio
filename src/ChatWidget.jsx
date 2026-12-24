import { useState } from "react";
import { Bot, X } from "lucide-react";
import Chatbot from "./Chatbot.jsx";
import "./ChatWidget.css";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="chat-widget">

      {/* Chat window */}
      <div
        className={`chat-window ${open ? "chat-window-open" : ""}`}
        aria-hidden={!open}
        hidden={!open}
      >
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">
              <Bot size={23} />
            </div>

            <div>
              <h3>Chayma's Assistant</h3>
              <p>
                <span className="online-dot"></span>
                Here to help you
              </p>
            </div>
          </div>

          <button
            type="button"
            className="chat-close"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
          >
            <X size={20} />
          </button>
        </div>

        {/* Chatbot content */}
        <div className="chat-content">
          <Chatbot />
        </div>

      </div>

      {/* Floating button */}
     {/* Floating button */}
<button
  type="button"
  className="chat-toggle"
  onClick={() => setOpen((prev) => !prev)}
  aria-label={open ? "Close assistant" : "Open assistant"}
  aria-expanded={open}
>
  <Bot size={27} />
</button>

    </div>
  );
}
