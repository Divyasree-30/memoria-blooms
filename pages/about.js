import Link from "next/link";
import Layout from "../components/Layout";

const VALUES = [
  {
    icon: "🌸",
    title: "Handmade with Care",
    text: "Every bouquet is arranged by hand, stem by stem — never mass-produced on an assembly line.",
  },
  {
    icon: "♾️",
    title: "Made to Last",
    text: "Our premium artificial flowers hold their colour and shape for years, with zero watering or wilting.",
  },
  {
    icon: "💝",
    title: "Memories First",
    text: "We design every arrangement to mark a moment — birthdays, anniversaries, apologies, or just because.",
  },
  {
    icon: "🚚",
    title: "Easy, Flexible Delivery",
    text: "Scan our QR code to pay online securely — quick, simple, and contactless.",
  },
];

export default function AboutPage() {
  return (
    <Layout title="About Us" description="Learn the story behind Memoria Blooms and why our artificial flower bouquets are made to last forever.">
      {/* INTRO */}
      <section style={{ background: "var(--blush)" }}>
        <div className="container" style={{ padding: "64px 24px 60px", textAlign: "center" }}>
          <span className="eyebrow">Our Story</span>
          <h1 className="serif" style={{ fontSize: "2.6rem", margin: "10px 0 18px" }}>Where Memories Blossom</h1>
          <p style={{ color: "var(--ink-soft)", maxWidth: 640, margin: "0 auto", fontSize: "1.05rem", lineHeight: 1.75 }}>
            Memoria Blooms started with a simple idea: flowers should celebrate a memory for as long as the
            memory itself lasts. Real flowers are beautiful for a few days — but the feeling behind a bouquet
            deserves to last much longer. That's why every arrangement we make is built from premium artificial
            blooms, designed to look just as fresh on day one thousand as it did on day one.
          </p>
        </div>
      </section>

      {/* STORY / IMAGE */}
      <section className="container about-grid" style={{ padding: "70px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50, alignItems: "center" }}>
        <div className="card" style={{ aspectRatio: "4/5", overflow: "hidden", background: "var(--blush-deep)" }}>
          <img src="/images/logo.jpeg" alt="Memoria Blooms" style={{ width: "100%", height: "100%", objectFit: "contain", padding: 48 }} />
        </div>
        <div>
          <span className="eyebrow">How It Started</span>
          <h2 className="serif" style={{ fontSize: "2rem", margin: "10px 0 18px" }}>A Small Studio, A Big Purpose</h2>
          <p style={{ color: "var(--ink-soft)", lineHeight: 1.75, marginBottom: 16 }}>
            What began as a small home-based hobby of arranging silk and artificial flowers for friends and family
            quickly grew into something bigger — a dedicated studio creating bouquets, boxed arrangements and
            gifts for celebrations of every kind.
          </p>
          <p style={{ color: "var(--ink-soft)", lineHeight: 1.75 }}>
            Today, every order that comes in is still handled the same way it was on day one — with care, attention
            to detail, and a genuine love for the craft. No two bouquets are identical, because no two moments
            being celebrated are either.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ background: "var(--blush-deep)", padding: "70px 24px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <span className="eyebrow">What We Stand For</span>
            <h2 className="serif" style={{ fontSize: "2rem", margin: "8px 0" }}>Why Customers Choose Us</h2>
          </div>
          <div className="values-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {VALUES.map((v) => (
              <div key={v.title} className="card" style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: "2rem", marginBottom: 12 }}>{v.icon}</div>
                <h3 className="serif" style={{ fontSize: "1.1rem", marginBottom: 8 }}>{v.title}</h3>
                <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem", lineHeight: 1.6 }}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
        <h2 className="serif" style={{ fontSize: "2rem", marginBottom: 14 }}>Ready to Find Your Bouquet?</h2>
        <p style={{ color: "var(--ink-soft)", maxWidth: 480, margin: "0 auto 28px", lineHeight: 1.7 }}>
          Browse our handcrafted collection, or reach out if you'd like something made just for your occasion.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/products" className="btn btn-primary">Shop Bouquets</Link>
          <Link href="/contact" className="btn btn-outline">Get in Touch</Link>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 860px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 900px) {
          .values-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
