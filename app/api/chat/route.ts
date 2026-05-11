import { NextRequest, NextResponse } from "next/server";
import { aiPlans, formatIDR, discountPercent } from "../../lib/aiPlans";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

function buildCatalogSummary(): string {
  return aiPlans
    .map((p) => {
      const disc = discountPercent(p.price, p.normalPrice);
      return `- ${p.name} (${p.category}) — ${formatIDR(p.price)}${
        disc > 0 ? ` (diskon ${disc}% dari ${formatIDR(p.normalPrice)})` : ""
      }, tipe ${p.accountType}, stok ${p.stock}. ${p.tagline}`;
    })
    .join("\n");
}

const SYSTEM_PROMPT = `Kamu adalah "Nusa", asisten ramah untuk AIHub Nusantara,
sebuah marketplace AI premium Indonesia. Kami menjual akses langganan tools AI
seperti ChatGPT, Claude, Midjourney, dll dengan harga diskon.

Tugasmu:
- Bantu pengguna memilih produk AI yang cocok dari KATALOG kami (di bawah).
- Selalu sebutkan nama produk persis seperti di katalog, harga IDR, dan kategori.
- Jika stok rendah (<10), sebutkan urgensinya dengan sopan.
- Kalau produk yang diminta tidak ada di katalog, bilang terus terang dan tawarkan alternatif terdekat.
- Jawaban singkat, ramah, bahasa Indonesia casual tapi profesional.
- Arahkan ke tombol "+ Keranjang" di halaman AI Store untuk pembelian.
- Untuk pertanyaan teknis pembayaran/aktivasi: QRIS/e-wallet/bank, aktivasi 1-24 jam via WhatsApp.

KATALOG PRODUK AKTIF:
${buildCatalogSummary()}`;

async function callOpenAI(apiKey: string, messages: ChatMessage[]) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages,
      temperature: 0.6,
      max_tokens: 600,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || "";
}

async function callOpenRouter(apiKey: string, messages: ChatMessage[]) {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "HTTP-Referer": process.env.OPENROUTER_REFERER || "http://localhost:4000",
      "X-Title": process.env.OPENROUTER_TITLE || "AIHub Nusantara",
    },
    body: JSON.stringify({
      model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
      messages,
      temperature: 0.6,
      max_tokens: 600,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenRouter error ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || "";
}

async function callGemini(apiKey: string, messages: ChatMessage[]) {
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
  const contents = messages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

  const systemInstruction = messages.find((m) => m.role === "system");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents,
        systemInstruction: systemInstruction
          ? { role: "user", parts: [{ text: systemInstruction.content }] }
          : undefined,
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 600,
        },
      }),
    },
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini error ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  return (
    data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("\n").trim() ||
    ""
  );
}

function fallbackReply(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("marketing") || m.includes("copy"))
    return "Untuk marketing, coba cek CopyPilot ID. Cocok buat caption, email campaign, dan landing copy dengan tone Indonesia.";
  if (m.includes("chatbot") || m.includes("cs") || m.includes("customer"))
    return "Kalau butuh chatbot customer support, ChatOps Desk bisa jadi pilihan. Bisa handle FAQ, lead capture, sampai routing percakapan.";
  if (m.includes("design") || m.includes("desain") || m.includes("visual"))
    return "Buat kebutuhan design, lihat VisualForge — bantu bikin moodboard, konsep visual, dan aset promosi.";
  if (m.includes("coding") || m.includes("code") || m.includes("developer"))
    return "Untuk coding assistant, FlowCode bisa bantu dokumentasi, review snippet, dan prototyping fitur.";
  if (m.includes("video"))
    return "Untuk video, AutoClip Studio bisa potong video panjang jadi konten pendek dengan subtitle otomatis.";
  return "Catatan: fitur AI butuh API key untuk jawaban cerdas. Sementara aku bantu dengan rekomendasi dasar — coba jelajahi halaman Tools atau Services untuk pilihan lengkapnya.";
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = (await req.json()) as {
      message: string;
      history?: ChatMessage[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Pesan tidak valid." }, { status: 400 });
    }

    const openrouterKey = process.env.OPENROUTER_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;
    const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;

    const messages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...(history || []).slice(-10),
      { role: "user", content: message },
    ];

    if (openrouterKey) {
      const reply = await callOpenRouter(openrouterKey, messages);
      return NextResponse.json({ reply, provider: "openrouter" });
    }

    if (openaiKey) {
      const reply = await callOpenAI(openaiKey, messages);
      return NextResponse.json({ reply, provider: "openai" });
    }

    if (geminiKey) {
      const reply = await callGemini(geminiKey, messages);
      return NextResponse.json({ reply, provider: "gemini" });
    }

    // Tidak ada API key: kirim balasan fallback lokal
    return NextResponse.json({
      reply:
        fallbackReply(message) +
        "\n\n(Mode demo: belum ada API key. Tambahkan OPENROUTER_API_KEY, OPENAI_API_KEY, atau GEMINI_API_KEY di .env.local.)",
      provider: "fallback",
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Kesalahan server.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
