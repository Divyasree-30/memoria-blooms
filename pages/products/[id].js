import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../../components/Layout";
import { useCart } from "../../context/CartContext";

export default function ProductDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("not found");
        return r.json();
      })
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <p style={{ textAlign: "center", padding: 80, color: "var(--ink-soft)" }}>Loading…</p>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout title="Product not found">
        <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
          <h2 className="serif">We couldn't find that bouquet</h2>
          <p style={{ color: "var(--ink-soft)", marginBottom: 24 }}>It may have been removed or the link is incorrect.</p>
          <Link href="/products" className="btn btn-primary">Back to Shop</Link>
        </div>
      </Layout>
    );
  }

  const images = product.images?.length ? product.images : ["/images/logo.jpeg"];

  return (
    <Layout title={product.name} description={product.description}>
      <section className="container" style={{ padding: "48px 24px 90px" }}>
        <div style={{ marginBottom: 22, fontSize: "0.85rem", color: "var(--ink-soft)" }}>
          <Link href="/products">Shop</Link> / <span>{product.category}</span>
        </div>

        <div className="pdp-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          <div>
            <div
  className="card"
  style={{
    aspectRatio: "4 / 5",
    overflow: "hidden",
    marginBottom: 14,
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <img
    src={images[activeImage]}
    alt={product.name}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "contain",
    }}
  />
</div>
            {images.length > 1 && (
              <div style={{ display: "flex", gap: 10 }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    style={{
                      width: 70,
                      height: 70,
                      borderRadius: 12,
                      overflow: "hidden",
                      border: i === activeImage ? "2px solid var(--dusty-rose)" : "1px solid var(--line)",
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="eyebrow">{product.category}</span>
            <h1 className="serif" style={{ fontSize: "2.2rem", margin: "10px 0 14px" }}>{product.name}</h1>
            <div style={{ marginBottom: 18 }}>
              {product.compareAtPrice ? <span className="price-strike">₹{product.compareAtPrice}</span> : null}
              <span className="price" style={{ fontSize: "1.8rem" }}>₹{product.price}</span>
            </div>
            <p style={{ color: "var(--ink-soft)", lineHeight: 1.75, marginBottom: 28, whiteSpace: "pre-line" }}>
              {product.description || "A beautifully handcrafted artificial flower arrangement, made to keep its beauty for years to come."}
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
              <label className="field-label" style={{ margin: 0 }}>Quantity</label>
              <div style={{ display: "flex", alignItems: "center", border: "1.5px solid var(--line)", borderRadius: 999, overflow: "hidden" }}>
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ padding: "8px 16px", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>−</button>
                <span style={{ padding: "0 14px", fontWeight: 500 }}>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} style={{ padding: "8px 16px", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem" }}>+</button>
              </div>
            </div>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product, qty);
                  setAdded(true);
                  setTimeout(() => setAdded(false), 2000);
                }}
              >
                {added ? "Added ✓" : "Add to Cart"}
              </button>
              <Link href="/cart" className="btn btn-outline">View Cart</Link>
            </div>

            <div className="divider" style={{ margin: "32px 0" }} />
            <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}>
              💳 Pay online instantly via UPI QR code at checkout.
            </p>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 860px) {
          .pdp-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
