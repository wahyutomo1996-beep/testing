"use client";

import { useState } from "react";

type QA = { q: string; a: string };

const FAQ: QA[] = [
  {
    q: "Bagaimana cara order produk di sini?",
    a: "Pilih produk, klik + Keranjang, lalu tekan Checkout via WhatsApp. Tim kami akan kirim invoice QRIS dalam 5 menit. Setelah bayar, akun dikirim ke WA maks 1–24 jam.",
  },
  {
    q: "Apakah akun yang dijual legal dan aman?",
    a: "Kami menyediakan akun resmi dengan izin reseller langsung dari provider atau subscription sharing yang diatur aman. Setiap akun punya garansi full replacement selama masa langganan.",
  },
  {
    q: "Apa bedanya Private, Shared, dan Akun Sendiri?",
    a: "Private: akun khusus satu user (paling aman). Shared: akun dipakai beberapa user sesuai slot (harga paling murah). Akun Sendiri: kami upgrade akun Google/OpenAI punya kamu via invite.",
  },
  {
    q: "Bagaimana kalau akunnya bermasalah di tengah langganan?",
    a: "Report ke support@nusantara.ai atau WhatsApp, tim akan replace max 1x24 jam. Kalau masalah dari provider pusat, kami kasih kompensasi durasi tambahan.",
  },
  {
    q: "Bisa minta produk yang belum ada di katalog?",
    a: "Bisa banget. Hubungi WhatsApp support dengan nama tools AI yang kamu butuhkan, kami akan cek ketersediaan dan kasih harga custom dalam 1 jam.",
  },
  {
    q: "Apakah harga sudah termasuk PPN dan biaya lain?",
    a: "Harga yang tampil sudah net — tidak ada biaya tambahan. Kecuali bank transfer antar-bank yang kadang kena biaya transfer dari sisi bank kamu.",
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="section">
      <div className="container faq-wrap">
        <div className="section-heading" style={{ textAlign: "center", margin: "0 auto 2rem" }}>
          <p className="eyebrow">FAQ</p>
          <h2>Pertanyaan yang sering ditanyakan</h2>
        </div>
        <div className="faq-list">
          {FAQ.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-q"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className="faq-chev" aria-hidden>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen ? <div className="faq-a">{item.a}</div> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
