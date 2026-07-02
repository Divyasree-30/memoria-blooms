import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import StarRating from "../components/StarRating";
import { useSiteSettings } from "../context/SettingsContext";

export default function Home() {
  const { settings } = useSiteSettings();
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/reviews").then((r) => r.json()),
      fetch("/api/offers").then((r) => r.json()),
    ])
      .then(([p, rv, of]) => {
        setProducts(Array.isArray(p) ? p : []);
        setReviews(Array.isArray(rv) ? rv.slice(0, 3) : []);
        setOffers(Array.isArray(of) ? of : []);
      })
      .finally(() => setLoading(false));
  }, []);

  const featured = products.filter((p) => p.featured).slice(0, 3);
  const shown = featured.length ? featured : products.slice(0, 3);
  const heroImage = products[0]?.images?.[0];
  const topOffer = offers[0];

  return (
    <Layout>
      {/* OFFER STRIP */}
      {topOffer && (
        <Link
          href="/offers"
          style={{
            display: "block",
            background: "var(--dusty-rose)",
            color: "#fff",
            textAlign: "center",
            padding: "10px 16px",
            fontSize: "0.88rem",
            fontWeight: 500,
          }}
        >
          🌸 {topOffer.highlight || topOffer.title}
          {topOffer.offerPrice ? ` — now ₹${topOffer.offerPrice}` : ""} — Tap to see all offers →
        </Link>
      )}

      {/* HERO */}
      <section style={{ background: "var(--blush)" }}>
        <div
          className="container hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            gap: 56,
            padding: "64px 24px 80px",
          }}
        >
          <div>
            <span className="eyebrow">Artificial Flower Bouquets · Made to Last</span>
            <h1 className="serif" style={{ fontSize: "3.2rem", lineHeight: 1.08, margin: "18px 0 22px" }}>
              {settings.heroHeadline}
            </h1>
            <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 480, marginBottom: 32 }}>
              {settings.heroSubtext}
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <Link href="/products" className="btn btn-primary">
                Shop Bouquets
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Custom Order Enquiry
              </Link>
            </div>
            <div style={{ display: "flex", gap: 28, marginTop: 40 }}>
              <div>
                <p className="serif" style={{ fontSize: "1.6rem", margin: 0 }}>100%</p>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>Handcrafted</p>
              </div>
              <div>
                <p className="serif" style={{ fontSize: "1.6rem", margin: 0 }}>Never</p>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>Wilts or Fades</p>
              </div>
              <div>
                <p className="serif" style={{ fontSize: "1.6rem", margin: 0 }}>UPI / QR</p>
                <p style={{ fontSize: "0.82rem", color: "var(--ink-soft)" }}>Easy Payment</p>
              </div>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div
              className="card"
              style={{
                aspectRatio: "4 / 5",
                overflow: "hidden",
                borderRadius: 28,
                background: "var(--blush-deep)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              >
            <img
              src="/images/logo.jpeg"
              alt="Memoria Blooms Logo"
              style={{
              width: "500px", // Adjust as needed
              height: "auto",
              objectFit: "contain",
              }}
              />
            </div>
            <div
              className="card"
              style={{
                position: "absolute",
                bottom: -22,
                left: -22,
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <StarRating rating={5} />
              <span style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}>Loved by our customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="container" style={{ padding: "20px 24px 80px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 32 }}>
          <div>
            <span className="eyebrow">Best Loved</span>
            <h2 className="serif" style={{ fontSize: "2rem", margin: "8px 0 0" }}>
              Bouquets Everyone Keeps Asking About
            </h2>
          </div>
          <Link href="/products" className="btn-ghost" style={{ color: "var(--dusty-rose-deep)", fontWeight: 500 }}>
            View all →
          </Link>
        </div>

        {loading ? (
          <p style={{ color: "var(--ink-soft)" }}>Loading bouquets…</p>
        ) : shown.length === 0 ? (
          <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-soft)" }}>
            Products will appear here once added from the admin dashboard.
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 28,
            }}
            className="product-grid"
          >
            {shown.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* WHY US */}
      <section style={{ background: "var(--blush-deep)", padding: "70px 24px" }}>
        <div className="container" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {[
            { title: "Crafted to Order", text: "Each bouquet is arranged by hand once your order comes in — never mass produced." },
            { title: "Forever Fresh", text: "Premium artificial blooms that hold their colour and shape for years, no watering needed." },
            { title: "Doorstep Delivery", text: "Scan our QR code and pay online instantly — fast, secure, and hassle-free." },
          ].map((b) => (
            <div key={b.title}>
              <h3 className="serif" style={{ fontSize: "1.3rem", marginBottom: 8 }}>{b.title}</h3>
              <p style={{ color: "var(--ink-soft)", lineHeight: 1.6, fontSize: "0.94rem" }}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS PREVIEW */}
      {reviews.length > 0 && (
        <section className="container" style={{ padding: "80px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span className="eyebrow">Kind Words</span>
            <h2 className="serif" style={{ fontSize: "2rem", margin: "8px 0 0" }}>
              What Our Customers Say
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="review-grid">
            {reviews.map((r) => (
              <div key={r._id} className="card" style={{ padding: 26 }}>
                <StarRating rating={r.rating} />
                <p style={{ margin: "14px 0", color: "var(--ink-soft)", lineHeight: 1.6, fontSize: "0.94rem" }}>
                  “{r.comment}”
                </p>
                <p className="serif" style={{ margin: 0 }}>— {r.name}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link href="/reviews" className="btn btn-outline">Read all reviews</Link>
          </div>
        </section>
      )}

      <style jsx>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .product-grid,
          .review-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .product-grid,
          .review-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 540px) {
          .hero-grid h1 {
            font-size: 2.2rem !important;
          }
        }
      `}</style>
    </Layout>
  );
}
