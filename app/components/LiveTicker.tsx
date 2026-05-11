"use client";

import { useEffect, useState } from "react";

const FEED = [
  { name: "Raka", city: "Jakarta", plan: "ChatGPT Plus" },
  { name: "Dina", city: "Bandung", plan: "Claude Pro" },
  { name: "Andi", city: "Surabaya", plan: "Midjourney Pro" },
  { name: "Vina", city: "Yogyakarta", plan: "Perplexity Pro" },
  { name: "Galih", city: "Bekasi", plan: "Cursor Pro" },
  { name: "Sheila", city: "Semarang", plan: "Gemini Advanced" },
  { name: "Fajar", city: "Medan", plan: "Leonardo AI" },
  { name: "Nadia", city: "Denpasar", plan: "Suno AI Pro" },
];

export default function LiveTicker() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 4000);
    const rotate = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % FEED.length);
        setVisible(true);
      }, 400);
    }, 8000);

    return () => {
      clearTimeout(show);
      clearInterval(rotate);
    };
  }, []);

  if (!visible) return null;
  const f = FEED[idx];

  return (
    <div className="live-ticker" role="status" aria-live="polite">
      <span className="live-dot" />
      <div>
        <strong>{f.name}</strong> dari {f.city} baru saja membeli <em>{f.plan}</em>
      </div>
      <button type="button" onClick={() => setVisible(false)} aria-label="Tutup">
        ✕
      </button>
    </div>
  );
}
