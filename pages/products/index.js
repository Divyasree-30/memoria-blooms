import { useEffect, useMemo, useState } from "react";
import Layout from "../../components/Layout";
import ProductCard from "../../components/ProductCard";

const CATEGORIES = ["All" , "Bouquet", "Key Chain", "Hair Accessories", "Decor Items", "Other"];

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => (category === "All" ? products : products.filter((p) => p.category === category)),
    [products, category]
  );

  return (
    <Layout title="Shop Bouquets" description="Browse our handcrafted artificial flower bouquets and arrangements.">
      <section className="container" style={{ padding: "56px 24px 90px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <span className="eyebrow">The Collection</span>
          <h1 className="serif" style={{ fontSize: "2.4rem", margin: "8px 0" }}>Bouquets &amp; Arrangements</h1>
          <p style={{ color: "var(--ink-soft)", maxWidth: 520, margin: "0 auto" }}>
            Every piece is handmade with premium artificial flowers — pick a style that fits your moment.
          </p>
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginBottom: 40 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={category === c ? "btn btn-primary" : "btn btn-outline"}
              style={{ padding: "9px 18px", fontSize: "0.85rem" }}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ textAlign: "center", color: "var(--ink-soft)" }}>Loading bouquets…</p>
        ) : filtered.length === 0 ? (
          <div className="card" style={{ padding: 50, textAlign: "center", color: "var(--ink-soft)" }}>
            No products in this category yet. Please check back soon.
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }} className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>

      <style jsx>{`
        @media (max-width: 900px) {
          .product-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .product-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
