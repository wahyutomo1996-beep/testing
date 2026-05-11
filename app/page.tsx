"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Chatbot from "./components/Chatbot";
import AIStore from "./components/AIStore";
import Cart, { CartItem } from "./components/Cart";
import FaqAccordion from "./components/FaqAccordion";
import Testimonials from "./components/Testimonials";
import LiveTicker from "./components/LiveTicker";
import BrandLogo from "./components/BrandLogo";
import { AIPlan } from "./lib/aiPlans";

type Tool = {
  id: string;
  name: string;
  category: string;
  desc: string;
  price: "Gratis" | "Freemium" | "Berbayar" | "Trial";
  rating: string;
  url: string;
};

type ShowcaseItem = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
  metric: string;
};

type ActivePage = "home" | "store" | "tools" | "services" | "enterprise" | "submit";

const categories = [
  { name: "Chatbot", count: "128 tools", tone: "teal", icon: "💬" },
  { name: "Desain", count: "96 tools", tone: "amber", icon: "🎨" },
  { name: "Produktivitas", count: "84 tools", tone: "blue", icon: "⚡" },
  { name: "Video", count: "71 tools", tone: "green", icon: "🎬" },
  { name: "Marketing", count: "63 tools", tone: "rose", icon: "📣" },
  { name: "Coding", count: "58 tools", tone: "violet", icon: "⌨️" },
];

const initialTools: Tool[] = [
  {
    id: "copypilot-id",
    name: "CopyPilot ID",
    category: "Marketing",
    desc: "Bantu susun caption, email campaign, dan landing copy dengan tone brand lokal.",
    price: "Freemium",
    rating: "4.9",
    url: "https://example.com/copypilot",
  },
  {
    id: "risetcepat",
    name: "RisetCepat",
    category: "Produktivitas",
    desc: "Ringkas artikel, dokumen, dan insight kompetitor menjadi brief siap pakai.",
    price: "Gratis",
    rating: "4.8",
    url: "https://example.com/risetcepat",
  },
  {
    id: "visualforge",
    name: "VisualForge",
    category: "Desain",
    desc: "Buat konsep visual, moodboard, dan aset promosi untuk tim kreatif.",
    price: "Berbayar",
    rating: "4.7",
    url: "https://example.com/visualforge",
  },
  {
    id: "flowcode",
    name: "FlowCode",
    category: "Coding",
    desc: "Asisten coding untuk dokumentasi, review snippet, dan prototyping fitur.",
    price: "Trial",
    rating: "4.8",
    url: "https://example.com/flowcode",
  },
  {
    id: "autoclip-studio",
    name: "AutoClip Studio",
    category: "Video",
    desc: "Potong video panjang menjadi konten pendek dengan headline dan subtitle otomatis.",
    price: "Freemium",
    rating: "4.6",
    url: "https://example.com/autoclip",
  },
  {
    id: "chatops-desk",
    name: "ChatOps Desk",
    category: "Chatbot",
    desc: "Bangun chatbot CS untuk FAQ, lead capture, dan routing percakapan pelanggan.",
    price: "Berbayar",
    rating: "4.7",
    url: "https://example.com/chatops",
  },
];

const priceFilters = ["Semua", "Gratis", "Freemium", "Berbayar", "Trial"] as const;

const services: ShowcaseItem[] = [
  {
    id: "ai-agent",
    title: "AI Agent Solutions",
    desc: "Rancang agen AI untuk customer support, lead qualification, workflow internal, dan otomasi riset.",
    tags: ["Automation", "ChatOps", "RAG"],
    metric: "24/7",
  },
  {
    id: "web-app",
    title: "Web & App Development",
    desc: "Bangun landing page, marketplace, dashboard, dan aplikasi operasional yang siap dikembangkan.",
    tags: ["Next.js", "Dashboard", "API"],
    metric: "MVP",
  },
  {
    id: "security",
    title: "Security Engineering",
    desc: "Audit alur data, hardening aplikasi, konfigurasi akses, dan rekomendasi keamanan produk digital.",
    tags: ["Audit", "Access", "Infra"],
    metric: "Risk",
  },
  {
    id: "consulting",
    title: "AI & Digital Consulting",
    desc: "Bantu mapping peluang AI, prioritas implementasi, estimasi biaya, dan roadmap eksekusi bisnis.",
    tags: ["Roadmap", "Strategy", "Ops"],
    metric: "Plan",
  },
];

const enterpriseSolutions: ShowcaseItem[] = [
  {
    id: "finance-admin",
    title: "Financial Administration",
    desc: "Pembukuan, laporan bulanan, pencatatan transaksi, dan ringkasan keuangan untuk pengambilan keputusan.",
    tags: ["Bookkeeping", "Reports", "Tax Prep"],
    metric: "Close",
  },
  {
    id: "inventory",
    title: "Inventory Management",
    desc: "Pantau stok, barang masuk dan keluar, reorder reminder, serta laporan pergerakan gudang.",
    tags: ["Stock", "Warehouse", "Logistics"],
    metric: "Live",
  },
  {
    id: "office-admin",
    title: "Office Administration",
    desc: "Manajemen dokumen, data entry, correspondence handling, dan administrasi kantor harian.",
    tags: ["Data Entry", "Documents", "Support"],
    metric: "Ops",
  },
  {
    id: "it-support",
    title: "IT & Technical Support",
    desc: "Maintenance perangkat, setup jaringan, backup, troubleshooting, dan dukungan teknis rutin.",
    tags: ["Network", "Backup", "Support"],
    metric: "SLA",
  },
  {
    id: "hr-payroll",
    title: "HR & Payroll Services",
    desc: "Kelola data karyawan, absensi, payroll, rekap administrasi, dan dokumen HR dasar.",
    tags: ["Payroll", "Attendance", "HR Admin"],
    metric: "HR",
  },
  {
    id: "analytics",
    title: "Business Analytics",
    desc: "Dashboard performa, laporan penjualan, analisis tren, dan insight berbasis data operasional.",
    tags: ["Dashboard", "Sales", "Insights"],
    metric: "BI",
  },
];

const steps = [
  {
    title: "Jelajahi & filter",
    desc: "Cari tools berdasarkan kategori, harga, atau kebutuhan kerja secara real-time.",
  },
  {
    title: "Bandingkan cepat",
    desc: "Lihat fitur utama, rating, dan model harga dalam satu tampilan ringkas.",
  },
  {
    title: "Konsultasi dengan AI",
    desc: "Tanya asisten Nusa untuk rekomendasi yang disesuaikan dengan konteks bisnismu.",
  },
];

function ShowcaseCard({
  item,
  actionLabel,
  onSelect,
}: {
  item: ShowcaseItem;
  actionLabel: string;
  onSelect: (item: ShowcaseItem) => void;
}) {
  return (
    <article className="showcase-card">
      <div className="showcase-metric">{item.metric}</div>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <div className="tag-row">
        {item.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <button type="button" onClick={() => onSelect(item)}>
        {actionLabel} →
      </button>
    </article>
  );
}

const NAV_ITEMS: { id: ActivePage; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "store", label: "AI Store" },
  { id: "tools", label: "Tools" },
  { id: "services", label: "Services" },
  { id: "enterprise", label: "Enterprise" },
  { id: "submit", label: "Submit" },
];

export default function Home() {
  const [activePage, setActivePage] = useState<ActivePage>("home");
  const [query, setQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<(typeof priceFilters)[number]>("Semua");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [savedTools, setSavedTools] = useState<string[]>([]);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [submittedTools, setSubmittedTools] = useState<Tool[]>([]);
  const [selectedShowcase, setSelectedShowcase] = useState<ShowcaseItem | null>(null);
  const [inquiryType, setInquiryType] = useState("Service");
  const [inquiryStatus, setInquiryStatus] = useState("");

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const cartCount = useMemo(() => cart.reduce((n, it) => n + it.qty, 0), [cart]);

  function addToCart(plan: AIPlan) {
    setCart((prev) => {
      const existing = prev.find((it) => it.id === plan.id);
      if (existing) {
        return prev.map((it) =>
          it.id === plan.id ? { ...it, qty: it.qty + 1 } : it,
        );
      }
      return [...prev, { ...plan, qty: 1 }];
    });
    setToast(`${plan.name} ditambahkan`);
  }

  function incCart(id: string) {
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, qty: it.qty + 1 } : it)));
  }

  function decCart(id: string) {
    setCart((prev) =>
      prev
        .map((it) => (it.id === id ? { ...it, qty: Math.max(0, it.qty - 1) } : it))
        .filter((it) => it.qty > 0),
    );
  }

  function removeCart(id: string) {
    setCart((prev) => prev.filter((it) => it.id !== id));
  }

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const tools = useMemo(() => [...submittedTools, ...initialTools], [submittedTools]);
  const totalSolutions = useMemo(
    () => services.length + enterpriseSolutions.length,
    [],
  );
  const filteredTools = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesQuery =
        !normalizedQuery ||
        [tool.name, tool.category, tool.desc, tool.price].some((value) =>
          value.toLowerCase().includes(normalizedQuery),
        );
      const matchesPrice = priceFilter === "Semua" || tool.price === priceFilter;
      const matchesCategory = activeCategory === "Semua" || tool.category === activeCategory;

      return matchesQuery && matchesPrice && matchesCategory;
    });
  }, [activeCategory, priceFilter, query, tools]);

  const toolsTitle =
    activeCategory === "Semua"
      ? "Semua tools AI dalam satu halaman ringkas."
      : `Tools AI untuk ${activeCategory}.`;

  function navigateToPage(page: ActivePage, category = "Semua") {
    setActivePage(page);
    setActiveCategory(category);
    setIsMenuOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigateToPage("tools", "Semua");
  }

  function handleCategorySelect(category: string) {
    navigateToPage("tools", category);
  }

  function handleSave(toolId: string) {
    setSavedTools((current) =>
      current.includes(toolId)
        ? current.filter((id) => id !== toolId)
        : [...current, toolId],
    );
  }

  function handleSubmitTool(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const category = String(formData.get("category") || "").trim();
    const desc = String(formData.get("desc") || "").trim();

    if (!name || !category || !desc) {
      setSubmitStatus("Lengkapi nama tool, kategori, dan deskripsi dulu.");
      return;
    }

    setSubmittedTools((current) => [
      {
        id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
        name,
        category,
        desc,
        price: "Trial",
        rating: "Baru",
        url: "https://example.com/submitted-tool",
      },
      ...current,
    ]);
    setSubmitStatus(`${name} berhasil ditambahkan ke daftar preview.`);
    event.currentTarget.reset();
    setActiveCategory("Semua");
    setPriceFilter("Semua");
    setActivePage("tools");
  }

  function handleInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("contactName") || "").trim();
    const company = String(formData.get("company") || "").trim();

    if (!name || !company) {
      setInquiryStatus("Isi nama dan perusahaan dulu supaya request bisa diproses.");
      return;
    }

    setInquiryStatus(
      `Request ${inquiryType} untuk ${company} tercatat. Tim akan menyiapkan brief demo untuk ${name}.`,
    );
    event.currentTarget.reset();
  }

  function openInquiry(type: string) {
    setInquiryType(type);
    setInquiryStatus("");
    setActivePage(type === "Enterprise" ? "enterprise" : "services");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <main>
      <header className="site-header">
        <nav className="nav container" aria-label="Navigasi utama">
          <button className="brand" type="button" onClick={() => navigateToPage("home")}>
            <span className="brand-mark">AI</span>
            <span>AIHub Nusantara</span>
          </button>

          <div className={`nav-links ${isMenuOpen ? "is-open" : ""}`} id="mobile-menu">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activePage === item.id ? "is-active" : ""}
                onClick={() => navigateToPage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="nav-right">
            <button
              type="button"
              className="cart-nav"
              onClick={() => setCartOpen(true)}
              aria-label={`Buka keranjang, ${cartCount} item`}
            >
              <span aria-hidden>🛒</span>
              {cartCount > 0 ? <span className="cart-badge">{cartCount}</span> : null}
            </button>

            <button
              className="menu-toggle"
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>

            <button
              className="nav-action"
              type="button"
              onClick={() => navigateToPage("store")}
            >
              Belanja →
            </button>
          </div>
        </nav>
      </header>

      {activePage === "home" ? (
        <>
          <section className="hero">
            <div className="container hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">Marketplace AI Tools #1 di Indonesia</p>
                <h1>
                  Akses <span className="gradient-text">AI Premium</span> legal,
                  harga paling ramah kantong.
                </h1>
                <p className="hero-lead">
                  ChatGPT, Claude, Midjourney, Perplexity, dan 14+ tools AI lainnya.
                  Diskon sampai 93%, aktif dalam 24 jam, garansi replacement.
                </p>
                <form className="search-panel" role="search" onSubmit={handleSearch}>
                  <input
                    aria-label="Cari tools AI"
                    placeholder="Cari: ChatGPT, Claude, Midjourney..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <button type="submit">Cari</button>
                </form>
                <div className="quick-actions">
                  <button type="button" onClick={() => navigateToPage("store")}>
                    🛍️ Beli AI Premium
                  </button>
                  <button type="button" onClick={() => handleCategorySelect("Marketing")}>
                    Marketing
                  </button>
                  <button type="button" onClick={() => handleCategorySelect("Coding")}>
                    Coding
                  </button>
                  <button type="button" onClick={() => navigateToPage("services")}>
                    Services
                  </button>
                </div>
                <div className="stats" aria-label="Statistik direktori">
                  <span>
                    <strong>17+</strong>
                    AI Premium
                  </span>
                  <span>
                    <strong>12K+</strong>
                    Customer
                  </span>
                  <span>
                    <strong>93%</strong>
                    Max diskon
                  </span>
                  <span>
                    <strong>24h</strong>
                    Aktivasi
                  </span>
                </div>
              </div>
              <div className="hero-media" aria-hidden>
                <div className="hero-badge top">
                  <span className="dot" /> AI aktif
                </div>

                <div className="hero-chat">
                  <div className="hero-chat-head">
                    <div className="hero-chat-avatar">N</div>
                    <div>
                      <strong>Nusa AI</strong>
                      <span><span className="hero-chat-status" /> online</span>
                    </div>
                  </div>
                  <div className="hero-chat-bubble bot">
                    Halo! Mau cari AI tools buat <em>content creation</em>?
                  </div>
                  <div className="hero-chat-bubble user">
                    Yang cocok buat bikin video youtube dong
                  </div>
                  <div className="hero-chat-bubble bot typing">
                    <span className="typing-indicator">
                      <span /><span /><span />
                    </span>
                  </div>
                </div>

                <div className="hero-chip chip-1">
                  <div className="chip-ico" style={{ background: "linear-gradient(135deg, #10a37f, #1fd197)" }}>
                    <BrandLogo slug="chatgpt-plus" size={20} />
                  </div>
                  <div>
                    <strong>ChatGPT Plus</strong>
                    <span>-77%</span>
                  </div>
                  <div className="chip-price">Rp 79K</div>
                </div>

                <div className="hero-chip chip-2">
                  <div className="chip-ico" style={{ background: "linear-gradient(135deg, #0f1022, #5b3cff)" }}>
                    <BrandLogo slug="midjourney" size={20} />
                  </div>
                  <div>
                    <strong>Midjourney</strong>
                    <span>-75%</span>
                  </div>
                  <div className="chip-price">Rp 120K</div>
                </div>

                <div className="hero-chip chip-3">
                  <div className="chip-ico" style={{ background: "linear-gradient(135deg, #1f9ea0, #34d3d5)" }}>
                    <BrandLogo slug="perplexity-pro" size={20} />
                  </div>
                  <div>
                    <strong>Perplexity</strong>
                    <span>-93%</span>
                  </div>
                  <div className="chip-price">Rp 25K</div>
                </div>

                <div className="hero-badge bottom">⚡ 500+ tools terindeks</div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-heading">
                <p className="eyebrow">Kategori populer</p>
                <h2>Pilih jalur sesuai pekerjaan yang ingin diselesaikan.</h2>
              </div>
              <div className="category-grid">
                <button
                  className={`category-card neutral ${
                    activeCategory === "Semua" ? "is-active" : ""
                  }`}
                  type="button"
                  onClick={() => handleCategorySelect("Semua")}
                >
                  <div className="category-icon">✨</div>
                  <h3>Semua</h3>
                  <p>{tools.length} tools</p>
                </button>
                {categories.map((category) => (
                  <button
                    className={`category-card ${category.tone} ${
                      activeCategory === category.name ? "is-active" : ""
                    }`}
                    key={category.name}
                    type="button"
                    onClick={() => handleCategorySelect(category.name)}
                  >
                    <div className="category-icon">{category.icon}</div>
                    <h3>{category.name === "Desain" ? "Design" : category.name}</h3>
                    <p>{category.count}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container workflow">
              <div className="section-heading">
                <p className="eyebrow">Alur pengguna</p>
                <h2>Dibuat untuk pencarian cepat dan keputusan praktis.</h2>
              </div>
              <div className="step-grid">
                {steps.map((step, index) => (
                  <article className="step-card" key={step.title}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <h3 style={{ color: "#fff", marginBottom: "0.5rem" }}>{step.title}</h3>
                    <p>{step.desc}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <Testimonials />
        </>
      ) : null}

      {activePage === "store" ? (
        <>
          <AIStore
            onAddToCart={addToCart}
            cartCount={cartCount}
            onOpenCart={() => setCartOpen(true)}
          />
          <FaqAccordion />
        </>
      ) : null}

      {activePage === "services" ? (
        <section className="section">
          <div className="container">
            <div className="split-heading">
              <div>
                <p className="eyebrow">Services</p>
                <h2>Layanan digital untuk mempercepat eksekusi produk.</h2>
              </div>
              <p>
                Paket service dibuat modular: mulai dari konsultasi, pengembangan aplikasi,
                otomasi AI, sampai audit teknis untuk bisnis yang ingin bergerak lebih cepat.
              </p>
            </div>
            <div className="showcase-grid">
              {services.map((service) => (
                <ShowcaseCard
                  actionLabel="Lihat service"
                  item={service}
                  key={service.id}
                  onSelect={setSelectedShowcase}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {activePage === "enterprise" ? (
        <section className="section">
          <div className="container">
            <div className="split-heading">
              <div>
                <p className="eyebrow">Enterprise solutions</p>
                <h2>Dukungan operasional untuk tim yang butuh sistem lebih rapi.</h2>
              </div>
              <p>
                Cocok untuk bisnis yang ingin merapikan administrasi, operasional, dan laporan
                tanpa membangun tim backend yang besar sejak awal.
              </p>
            </div>
            <div className="enterprise-grid">
              {enterpriseSolutions.map((solution) => (
                <ShowcaseCard
                  actionLabel="Bahas solusi"
                  item={solution}
                  key={solution.id}
                  onSelect={setSelectedShowcase}
                />
              ))}
            </div>
            <div className="page-actions">
              <button type="button" onClick={() => openInquiry("Enterprise")}>
                Minta proposal enterprise
              </button>
            </div>
          </div>
        </section>
      ) : null}

      {activePage === "tools" ? (
        <section className="section tools-band">
          <div className="container tools-layout">
            <aside className="tools-intro">
              <p className="eyebrow">Tools unggulan</p>
              <h2>{toolsTitle}</h2>
              <p>
                Setiap card menonjolkan fungsi utama, model harga, dan rating agar cepat
                mengambil keputusan.
              </p>
              <div className="page-tabs" aria-label="Pilih kategori">
                {["Semua", "Marketing", "Desain", "Coding"].map((category) => (
                  <button
                    className={activeCategory === category ? "is-active" : ""}
                    key={category}
                    type="button"
                    onClick={() => handleCategorySelect(category)}
                  >
                    {category === "Desain" ? "Design" : category}
                  </button>
                ))}
              </div>
              <div className="filter-row" aria-label="Filter harga">
                {priceFilters.map((filter) => (
                  <button
                    className={priceFilter === filter ? "is-active" : ""}
                    key={filter}
                    type="button"
                    onClick={() => setPriceFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <button
                className="reset-button"
                type="button"
                onClick={() => {
                  setQuery("");
                  setPriceFilter("Semua");
                  setActiveCategory("Semua");
                }}
              >
                Reset filter
              </button>
            </aside>
            <div>
              <div className="result-bar">
                <span>
                  {filteredTools.length} hasil
                  {activeCategory !== "Semua" ? ` untuk ${activeCategory}` : ""}
                </span>
                <span>{savedTools.length} disimpan</span>
              </div>
              <div className="tool-list">
                {filteredTools.length > 0 ? (
                  filteredTools.map((tool) => (
                    <article className="tool-card" key={tool.id}>
                      <div>
                        <span className="tool-tag">{tool.category}</span>
                        <h3>{tool.name}</h3>
                        <p>{tool.desc}</p>
                        <div className="card-actions">
                          <button type="button" onClick={() => setSelectedTool(tool)}>
                            Detail
                          </button>
                          <button type="button" onClick={() => handleSave(tool.id)}>
                            {savedTools.includes(tool.id) ? "✓ Tersimpan" : "Simpan"}
                          </button>
                        </div>
                      </div>
                      <div className="tool-meta">
                        <span>{tool.price}</span>
                        <span>⭐ {tool.rating}</span>
                        <a href={tool.url} target="_blank" rel="noreferrer">
                          Buka →
                        </a>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="empty-state">
                    <h3>Tidak ada tools yang cocok.</h3>
                    <p>Coba reset filter atau gunakan kata kunci yang lebih umum.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {activePage === "services" || activePage === "enterprise" ? (
        <section className="section">
          <div className="container consultation-panel">
            <div>
              <p className="eyebrow">Konsultasi</p>
              <h2>Pilih kebutuhan, lalu siapkan brief awal untuk tim.</h2>
              <p>
                Ceritakan prioritas bisnis, skala tim, dan target implementasi agar rekomendasi
                layanan bisa disusun dengan konteks yang tepat.
              </p>
              <div className="consultation-options" aria-label="Pilih tipe konsultasi">
                {["Service", "Enterprise", "AI Tools"].map((type) => (
                  <button
                    className={inquiryType === type ? "is-active" : ""}
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <form className="submit-form" onSubmit={handleInquiry}>
              <label>
                Nama
                <input name="contactName" type="text" placeholder="Nama kontak" />
              </label>
              <label>
                Perusahaan
                <input name="company" type="text" placeholder="Nama perusahaan" />
              </label>
              <label>
                Kebutuhan
                <textarea
                  name="needs"
                  placeholder={`Ceritakan kebutuhan untuk ${inquiryType.toLowerCase()}`}
                />
              </label>
              <button type="submit">Kirim Request {inquiryType}</button>
              {inquiryStatus ? <div className="form-status">{inquiryStatus}</div> : null}
            </form>
          </div>
        </section>
      ) : null}

      {activePage === "submit" ? (
        <section className="section">
          <div className="container submit-panel">
            <div>
              <p className="eyebrow">Submit tool</p>
              <h2>Punya produk AI? Ajukan untuk masuk kurasi.</h2>
              <p>
                Bantu pengguna menemukan produkmu melalui direktori yang rapi, mudah dipindai,
                dan relevan dengan kebutuhan kerja mereka.
              </p>
              {submitStatus ? <div className="form-status">{submitStatus}</div> : null}
            </div>
            <form className="submit-form" onSubmit={handleSubmitTool}>
              <label>
                Nama tool
                <input name="name" type="text" placeholder="Contoh: ContentAI Pro" />
              </label>
              <label>
                Kategori
                <select name="category" defaultValue="">
                  <option value="" disabled>
                    Pilih kategori
                  </option>
                  {categories.map((category) => (
                    <option key={category.name}>{category.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Deskripsi singkat
                <textarea name="desc" placeholder="Jelaskan manfaat utama tool ini" />
              </label>
              <button type="submit">Kirim Pengajuan</button>
            </form>
          </div>
        </section>
      ) : null}

      {selectedTool ? (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedTool(null)}>
          <section
            className="tool-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Detail ${selectedTool.name}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setSelectedTool(null)}>
              ✕
            </button>
            <span className="tool-tag">{selectedTool.category}</span>
            <h2>{selectedTool.name}</h2>
            <p>{selectedTool.desc}</p>
            <div className="modal-meta">
              <span>Harga: {selectedTool.price}</span>
              <span>⭐ {selectedTool.rating} / 5</span>
            </div>
            <div className="card-actions">
              <button type="button" onClick={() => handleSave(selectedTool.id)}>
                {savedTools.includes(selectedTool.id) ? "Hapus simpan" : "Simpan tool"}
              </button>
              <a href={selectedTool.url} target="_blank" rel="noreferrer">
                Buka Website →
              </a>
            </div>
          </section>
        </div>
      ) : null}

      {selectedShowcase ? (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelectedShowcase(null)}
        >
          <section
            className="tool-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Detail ${selectedShowcase.title}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedShowcase(null)}
            >
              ✕
            </button>
            <span className="tool-tag">{selectedShowcase.metric}</span>
            <h2>{selectedShowcase.title}</h2>
            <p>{selectedShowcase.desc}</p>
            <div className="tag-row modal-tags">
              {selectedShowcase.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="card-actions">
              <button
                type="button"
                onClick={() => {
                  openInquiry(selectedShowcase.title);
                  setSelectedShowcase(null);
                }}
              >
                Jadwalkan diskusi
              </button>
              <button type="button" onClick={() => setSelectedShowcase(null)}>
                Kembali
              </button>
            </div>
          </section>
        </div>
      ) : null}

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: "1rem" }}>
              <span className="brand-mark">AI</span>
              <span>AIHub Nusantara</span>
            </div>
            <p>
              Marketplace AI Premium Indonesia — akses ChatGPT, Claude, Midjourney, dan tools
              AI lainnya dengan harga paling bersahabat.
            </p>
          </div>
          <div>
            <h4>Navigasi</h4>
            <ul>
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <button type="button" onClick={() => navigateToPage(n.id)}>
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Kontak</h4>
            <ul>
              <li>support@nusantara.ai</li>
              <li>
                <a
                  href="https://wa.me/6281368968924"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp: +62 813-6896-8924
                </a>
              </li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
          <div>
            <h4>Pembayaran</h4>
            <div className="pay-row">
              <span>QRIS</span>
              <span>OVO</span>
              <span>GoPay</span>
              <span>BCA</span>
              <span>Mandiri</span>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} AIHub Nusantara. All rights reserved.</span>
          <span>Built with Next.js · Powered by OpenRouter AI</span>
        </div>
      </footer>

      <Cart
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onInc={incCart}
        onDec={decCart}
        onRemove={removeCart}
        onCheckout={() => setCartOpen(false)}
      />

      <LiveTicker />

      {toast ? <div className="toast">✓ {toast}</div> : null}

      <Chatbot />
    </main>
  );
}
