"use client";

import { useState, useRef, useEffect } from "react";

const STARTER_PROMPTS = [
  "what's the rag-app project about?",
  "how does he approach building agents?",
  "is the voice assistant finished?",
];

export default function ChatDemo() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text) {
    const content = text.trim();
    if (!content || loading) return;

    const nextMessages = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "connection error");
      }

      setMessages([...nextMessages, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err.message || "something went wrong");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="chat-demo">
      <div className="chat-titlebar">
        <span className="tl-dot red" />
        <span className="tl-dot yellow" />
        <span className="tl-dot green" />
        <span className="tl-title">ask-mr — zsh</span>
      </div>

      <div className="chat-messages" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="chat-empty">
            <p>type a question, or try one of these:</p>
            <div className="chat-starters">
              {STARTER_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="chat-starter"
                  onClick={() => sendMessage(prompt)}
                  disabled={loading}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`chat-line ${m.role === "assistant" ? "assistant" : ""}`}>
            <span className="prompt">{m.role === "assistant" ? "assistant> " : "you@site:~$ "}</span>
            {m.content}
          </div>
        ))}

        {loading && (
          <div className="chat-line assistant">
            <span className="prompt">assistant&gt; </span>
            <span className="chat-typing">thinking…</span>
          </div>
        )}
      </div>

      {error && <p className="chat-error">error: {error}</p>}

      <form className="chat-input-row" onSubmit={handleSubmit}>
        <span className="prompt-glyph">{">"}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ask about a project, stack, or approach…"
          disabled={loading}
          maxLength={500}
          autoComplete="off"
        />
        <button type="submit" disabled={loading || !input.trim()}>
          run
        </button>
      </form>
    </div>
  );
}
