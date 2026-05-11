"use client";

import BrandLogo from "./BrandLogo";
import { AIPlan, formatIDR } from "../lib/aiPlans";

export type CartItem = AIPlan & { qty: number };

type Props = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onInc: (id: string) => void;
  onDec: (id: string) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
};

const WHATSAPP_NUMBER = "6281368968924";

export default function Cart({
  open,
  items,
  onClose,
  onInc,
  onDec,
  onRemove,
  onCheckout,
}: Props) {
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const saved = items.reduce(
    (sum, it) => sum + Math.max(0, it.normalPrice - it.price) * it.qty,
    0,
  );

  function handleCheckout() {
    if (items.length === 0) return;
    const lines = items
      .map(
        (it, idx) =>
          `${idx + 1}. ${it.name} (${it.accountType}) x${it.qty} — ${formatIDR(
            it.price * it.qty,
          )}`,
      )
      .join("\n");
    const text = encodeURIComponent(
      `Halo DAQQU, saya mau order:\n${lines}\n\nTotal: ${formatIDR(subtotal)}\nMohon info pembayaran 🙏`,
    );
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    onCheckout();
  }

  return (
    <div
      className={`cart-overlay ${open ? "is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <div className="cart-backdrop" onClick={onClose} />
      <aside className="cart-drawer">
        <header className="cart-head">
          <div>
            <p className="eyebrow">Keranjang</p>
            <h3>{items.length} item</h3>
          </div>
          <button type="button" onClick={onClose} className="cart-close-btn" aria-label="Tutup">
            ✕
          </button>
        </header>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">
              <span aria-hidden>🛒</span>
              <h4>Keranjang masih kosong</h4>
              <p>Jelajahi katalog premium dan tambahkan langganan yang kamu butuhkan.</p>
            </div>
          ) : (
            items.map((it) => (
              <div key={it.id} className="cart-item">
                <div className="cart-item-ico" style={{ background: it.accent }}>
                  <BrandLogo slug={it.slug} size={28} />
                </div>
                <div className="cart-item-body">
                  <strong>{it.name}</strong>
                  <span>{it.category} · {it.accountType}</span>
                  <div className="cart-item-price">
                    {formatIDR(it.price * it.qty)}
                    {it.normalPrice > it.price ? (
                      <s>{formatIDR(it.normalPrice * it.qty)}</s>
                    ) : null}
                  </div>
                  <div className="cart-qty">
                    <button type="button" onClick={() => onDec(it.id)} aria-label="Kurangi">
                      −
                    </button>
                    <span>{it.qty}</span>
                    <button type="button" onClick={() => onInc(it.id)} aria-label="Tambah">
                      +
                    </button>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => onRemove(it.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="cart-foot">
          {saved > 0 ? (
            <div className="cart-saved">
              🎉 Kamu hemat <strong>{formatIDR(saved)}</strong>
            </div>
          ) : null}
          <div className="cart-total">
            <span>Total</span>
            <strong>{formatIDR(subtotal)}</strong>
          </div>
          <button
            type="button"
            className="cart-checkout"
            disabled={items.length === 0}
            onClick={handleCheckout}
          >
            Checkout via WhatsApp →
          </button>
          <p className="cart-note">
            Pembayaran aman via QRIS. Tim kami akan balas invoice max 5 menit.
          </p>
        </footer>
      </aside>
    </div>
  );
}
