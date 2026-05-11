"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

type Role = "user" | "bot";

type Message = {
  id: string;
  role: Role;
  content: string;
  error?: boolean;
};

const SUGGESTIONS = [
  "Tools AI untuk marketing",
  "Rekomendasikan chatbot CS",
  "Bandingkan tools design",
  "Bantu pilih tools coding",
];

const WELCOME: Message = {
  id: "welcome",
  role: "bot",
  content:
    "Halo, aku Nusa 👋 asisten AIHub Nusantara. Ceritain kebutuhanmu, nanti aku bantu rekomendasikan tools atau layanan yang pas.",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const historyForApi = useMemo(
    () =>
      messages
        .filter((m) => m.id !== "welcome" && !m.error)
        .map((m) => ({ role: m.role === "user" ? "user" : "assistant", content: m.content })),
    [messages],
  );

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || "Gagal menghubungi asisten.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "bot",
          content: data.reply || "Belum ada balasan.",
        },
      ]);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Terjadi kesalahan tidak diketahui.";
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "bot",
          content: `⚠️ ${message}`,
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  if (!open) {
    return (
      <button
        type="button"
        className="chat-launcher"
        onClick={() => setOpen(true)}
        aria-label="Buka asisten AI"
      >
        <span className="avatar" aria-hidden>
          💬
        </span>
        Tanya Nusa AI
      </button>
    );
  }

  return (
    <aside className="chat-window" role="dialog" aria-label="Asisten AI">
      <header className="chat-head">
        <div className="bot-avatar" aria-hidden>
          N
        </div>
        <div className="chat-head-info">
          <strong>Nusa Assistant</strong>
          <span>
            <span className="status-dot" /> Online • powered by AI
          </span>
        </div>
        <button
          type="button"
          className="chat-close"
          onClick={() => setOpen(false)}
          aria-label="Tutup chat"
        >
          Tutup
        </button>
      </header>

      <div className="chat-body" ref={bodyRef}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-bubble ${msg.role}${msg.error ? " error" : ""}`}
          >
            {msg.content}
          </div>
        ))}
        {loading ? (
          <div className="chat-bubble bot" aria-label="Asisten sedang mengetik">
            <span className="typing-indicator">
              <span />
              <span />
              <span />
            </span>
          </div>
        ) : null}
      </div>

      {messages.length <= 1 ? (
        <div className="chat-suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" onClick={() => sendMessage(s)}>
              {s}
            </button>
          ))}
        </div>
      ) : null}

      <form className="chat-input" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tulis pertanyaan..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Pesan untuk asisten"
        />
        <button type="submit" disabled={!input.trim() || loading} aria-label="Kirim">
          ➤
        </button>
      </form>
    </aside>
  );
}
