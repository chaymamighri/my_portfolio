import { useEffect, useRef, useState } from "react";
import { faq } from "./faqData.js";
import { Send } from "lucide-react";
import { findAnswer } from "./Match.js";
import "./Chatbot.css";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! Feel free to ask me anything about Chayma's profile." },  ]);
  const [input, setInput] = useState("");
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    list.scrollTop = list.scrollHeight;
  }, [messages]);

  const send = (text) => {
    const question = text.trim();
    if (!question) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text: question },
      { from: "bot", text: findAnswer(question) },
    ]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <section className="chatbot">
      <div className="chatbot-messages" ref={listRef} aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={`msg ${m.from}`}>{m.text}</p>
        ))}
      </div>
      <div className="chatbot-suggestions">
        {faq.slice(0, 4).map((item) => (
          <button key={item.question} type="button" onClick={() => send(item.question)}>
            {item.question}
          </button>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <input
          value={input}
onChange={(e) => setInput(e.target.value)}
placeholder="Your question..."
aria-label="Your question"
        />
<button
  type="submit"
  disabled={!input.trim()}
  aria-label="Envoyer le message"
>
  <Send size={18} strokeWidth={2} />
</button>
      </form>
    </section>
  );
}