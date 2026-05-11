"use client";

import { useMemo, useState } from "react";
import BrandLogo from "./BrandLogo";
import {
  AIPlan,
  PLAN_CATEGORIES,
  PlanCategory,
  aiPlans,
  discountPercent,
  formatIDR,
} from "../lib/aiPlans";

type Props = {
  onAddToCart: (plan: AIPlan) => void;
  cartCount: number;
  onOpenCart: () => void;
};

type Filter = "Semua" | PlanCategory;

export default function AIStore({ onAddToCart, cartCount, onOpenCart }: Props) {
  const [filter, setFilter] = useState<Filter>("Semua");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"popular" | "cheap" | "discount">("popular");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = aiPlans.filter((p) => {
      const byFilter = filter === "Semua" || p.category === filter;
      const byQuery =
        !q ||
        [p.name, p.tagline, p.category, p.accountType]
          .some((v) => v.toLowerCase().includes(q));
      return byFilter && byQuery;
    });

    const scoreOf = (p: AIPlan) =>
      p.badge === "Best Seller" ? 3 : p.badge === "Hot" ? 2 : p.badge === "New" ? 1 : 0;

    return [...list].sort((a, b) => {
      if (sort === "cheap") return a.price - b.price;
      if (sort === "discount")
        return discountPercent(b.price, b.normalPrice) -
          discountPercent(a.price, a.normalPrice);
      return scoreOf(b) - scoreOf(a);
    });
  }, [filter, search, sort]);

  return (
    <section className="section store-section">
      <div className="container">
        <div className="store-hero">
          <div>
            <p className="eyebrow">AI Premium Store</p>
            <h2>
              Akses <span className="gradient-text">AI premium</span> legal,
              harga ramah kantong.
            </h2>
            <p className="store-lead">
              Langganan ChatGPT, Claude, Midjourney, dan 14+ tools AI lainnya dengan
              diskon hingga 93%. Pengiriman instan via WhatsApp dalam 1–24 jam.
            </p>
            <div className="store-trust">
              <span>✓ Pembayaran QRIS & e-wallet</span>
              <span>✓ Garansi full replacement</span>
              <span>✓ Support 24/7</span>
            </div>
          </div>
          <div className="store-hero-cart">
            <button type="button" onClick={onOpenCart} className="cart-hero-btn">
              <span className="cart-icon" aria-hidden>🛒</span>
              <div>
                <strong>Keranjang</strong>
                <span>{cartCount} item</span>
              </div>
              <span className="cart-arrow">→</span>
            </button>
            <div className="store-stats">
              <div>
                <strong>{aiPlans.length}</strong>
                <span>Produk</span>
              </div>
              <div>
                <strong>12K+</strong>
                <span>Customer</span>
              </div>
              <div>
                <strong>4.9★</strong>
                <span>Rating</span>
              </div>
            </div>
          </div>
        </div>

        <div className="store-controls">
          <div className="store-search">
            <span aria-hidden>🔍</span>
            <input
              type="text"
              placeholder="Cari produk (contoh: Claude, Midjourney, coding...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Cari produk"
            />
          </div>
          <div className="store-sort">
            <label>
              Urutkan:
              <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                <option value="popular">Paling populer</option>
                <option value="cheap">Termurah</option>
                <option value="discount">Diskon terbesar</option>
              </select>
            </label>
          </div>
        </div>

        <div className="store-tabs" role="tablist" aria-label="Filter kategori">
          {(["Semua", ...PLAN_CATEGORIES] as Filter[]).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={filter === c}
              className={filter === c ? "is-active" : ""}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="plan-grid">
          {filtered.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onAddToCart={onAddToCart} />
          ))}
          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>Ga ada produk yang cocok</h3>
              <p>Coba kata kunci lain atau reset filter kategori.</p>
            </div>
          ) : null}
        </div>

        <div className="store-steps">
          <div className="section-heading" style={{ marginBottom: "1.8rem" }}>
            <p className="eyebrow">Cara berlangganan</p>
            <h2>4 langkah singkat, aktif dalam 24 jam.</h2>
          </div>
          <div className="steps-timeline">
            {[
              { n: "01", t: "Pilih Produk", d: "Pilih tool AI yang dibutuhkan dari katalog kami." },
              { n: "02", t: "Checkout", d: "Tambah ke keranjang, lanjut ke WhatsApp untuk invoice." },
              { n: "03", t: "Pembayaran QRIS", d: "Bayar via QRIS, e-wallet, atau transfer bank." },
              { n: "04", t: "Aktivasi", d: "Akun dikirim ke WA kamu dalam 1–24 jam." },
            ].map((s) => (
              <div key={s.n} className="timeline-card">
                <span className="timeline-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  plan,
  onAddToCart,
}: {
  plan: AIPlan;
  onAddToCart: (plan: AIPlan) => void;
}) {
  const pct = discountPercent(plan.price, plan.normalPrice);
  const low = plan.stock <= 10;

  return (
    <article className="plan-card">
      <div className="plan-head" style={{ background: plan.accent }}>
        <div className="plan-icon plan-icon-brand" aria-hidden>
          <BrandLogo slug={plan.slug} size={56} />
        </div>
        {pct > 0 ? <div className="plan-discount">-{pct}%</div> : null}
        {plan.badge ? (
          <div className={`plan-badge badge-${plan.badge.toLowerCase().replace(/\s+/g, "-")}`}>
            {plan.badge}
          </div>
        ) : null}
      </div>
      <div className="plan-body">
        <div className="plan-category">{plan.category}</div>
        <h3>{plan.name}</h3>
        <p>{plan.tagline}</p>
        <ul className="plan-highlights">
          {plan.highlights.map((h) => (
            <li key={h}>
              <span aria-hidden>✓</span>
              {h}
            </li>
          ))}
        </ul>
        <div className="plan-meta">
          <span className="plan-account">{plan.accountType}</span>
          <span className="plan-duration">{plan.duration}</span>
          <span className={`plan-stock ${low ? "low" : ""}`}>
            <span className="dot" /> Stok {plan.stock}
          </span>
        </div>
        <div className="plan-price-row">
          <div>
            {plan.normalPrice > plan.price ? (
              <span className="plan-normal">{formatIDR(plan.normalPrice)}</span>
            ) : null}
            <span className="plan-price">{formatIDR(plan.price)}</span>
          </div>
          <button type="button" className="plan-add" onClick={() => onAddToCart(plan)}>
            + Keranjang
          </button>
        </div>
      </div>
    </article>
  );
}
