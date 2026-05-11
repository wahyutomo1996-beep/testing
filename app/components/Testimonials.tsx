const testimonials = [
  {
    quote:
      "Harga Perplexity Pro-nya gila murah. Transaksi cepat, akun aman dari awal sampai habis langganan.",
    name: "Rizky Pratama",
    role: "Content Writer",
    initial: "R",
  },
  {
    quote:
      "Subscribe Midjourney disini hemat 75%. Tim CS fast response, akun udah aktif dalam 30 menit.",
    name: "Anissa Dewi",
    role: "Graphic Designer",
    initial: "A",
  },
  {
    quote:
      "Pakai Cursor Pro & Claude dari sini hampir 6 bulan, zero masalah. Worth banget buat freelancer.",
    name: "Bayu Setiawan",
    role: "Full-stack Developer",
    initial: "B",
  },
  {
    quote:
      "Sempet skeptis, ternyata legit. Garansi replacement bener-bener jalan. Sekarang langganan tim.",
    name: "Sarah Wijaya",
    role: "Startup Founder",
    initial: "S",
  },
];

const brands = [
  "OpenAI",
  "Anthropic",
  "Google AI",
  "Midjourney",
  "Perplexity",
  "Runway",
  "Figma",
  "Suno",
];

export default function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="brand-strip" aria-label="Partner AI">
          {brands.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>

        <div className="section-heading" style={{ margin: "3rem 0 2rem" }}>
          <p className="eyebrow">Testimoni</p>
          <h2>Dipercaya 12.000+ kreator & bisnis Indonesia.</h2>
        </div>

        <div className="testi-grid">
          {testimonials.map((t) => (
            <figure key={t.name} className="testi-card">
              <div className="testi-stars">★★★★★</div>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <div className="testi-avatar">{t.initial}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="trust-strip">
          <div>
            <strong>QRIS</strong>
            <span>All e-wallet</span>
          </div>
          <div>
            <strong>Bank Transfer</strong>
            <span>BCA · Mandiri · BNI</span>
          </div>
          <div>
            <strong>WhatsApp</strong>
            <span>Support 24/7</span>
          </div>
          <div>
            <strong>Garansi</strong>
            <span>Full replacement</span>
          </div>
        </div>
      </div>
    </section>
  );
}
