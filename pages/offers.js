import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../components/Layout";
import OfferCard from "../components/OfferCard";

export default function OffersPage() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/offers")
      .then((r) => r.json())
      .then((data) => setOffers(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout
      title="Offers"
      description="Special offers and seasonal discounts on artificial flower bouquets at Memoria Blooms."
    >
      <section className="container" style={{ padding: "56px 24px 90px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <span className="eyebrow">Limited Time</span>
          <h1 className="serif" style={{ fontSize: "2.2rem", margin: "8px 0" }}>Current Offers</h1>
          <p style={{ color: "var(--ink-soft)", maxWidth: 520, margin: "0 auto" }}>
            Seasonal discounts, bundle deals and festive specials on our handcrafted bouquets.
          </p>
        </div>

        {loading ? (
          <p style={{ textAlign: "center", color: "var(--ink-soft)" }}>Loading offers…</p>
        ) : offers.length === 0 ? (
          <div className="card" style={{ padding: 50, textAlign: "center", color: "var(--ink-soft)" }}>
            <p style={{ marginBottom: 16 }}>No active offers right now — check back soon, or browse our full collection.</p>
            <Link href="/products" className="btn btn-primary">Shop Bouquets</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }} className="offers-grid">
            {offers.map((o) => (
              <OfferCard key={o._id} offer={o} />
            ))}
          </div>
        )}
      </section>

      <style jsx>{`
        @media (max-width: 900px) {
          .offers-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .offers-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
