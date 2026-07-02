import Link from "next/link";
import Layout from "../components/Layout";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal, hydrated } = useCart();

  if (!hydrated) {
    return (
      <Layout title="Your Cart">
        <p style={{ textAlign: "center", padding: 80, color: "var(--ink-soft)" }}>Loading your cart…</p>
      </Layout>
    );
  }

  return (
    <Layout title="Your Cart">
      <section className="container" style={{ padding: "48px 24px 90px" }}>
        <h1 className="serif" style={{ fontSize: "2.2rem", marginBottom: 28 }}>Your Cart</h1>

        {items.length === 0 ? (
          <div className="card" style={{ padding: 60, textAlign: "center" }}>
            <p style={{ color: "var(--ink-soft)", marginBottom: 20 }}>Your cart is empty right now.</p>
            <Link href="/products" className="btn btn-primary">Browse Bouquets</Link>
          </div>
        ) : (
          <div className="cart-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 36 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {items.map((item) => (
                <div key={item.productId} className="card" style={{ display: "flex", gap: 16, padding: 16, alignItems: "center" }}>
                  <img
                    src={item.image || "/images/logo.jpeg"}
                    alt={item.name}
                    style={{ width: 84, height: 84, borderRadius: 14, objectFit: "cover", flexShrink: 0 }}
                  />
                  <div style={{ flex: 1 }}>
                    <p className="serif" style={{ margin: "0 0 6px", fontSize: "1.1rem" }}>{item.name}</p>
                    <p className="price" style={{ fontSize: "1.05rem" }}>₹{item.price}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", border: "1.5px solid var(--line)", borderRadius: 999, overflow: "hidden" }}>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      style={{ padding: "6px 14px", background: "none", border: "none", cursor: "pointer" }}
                    >
                      −
                    </button>
                    <span style={{ padding: "0 10px" }}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      style={{ padding: "6px 14px", background: "none", border: "none", cursor: "pointer" }}
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="btn-ghost"
                    style={{ color: "var(--dusty-rose-deep)", fontSize: "0.85rem" }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: 26, alignSelf: "start" }}>
              <h3 className="serif" style={{ marginTop: 0 }}>Order Summary</h3>
              <div style={{ display: "flex", justifyContent: "space-between", margin: "16px 0", color: "var(--ink-soft)" }}>
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", margin: "16px 0", color: "var(--ink-soft)", fontSize: "0.85rem" }}>
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="divider" style={{ margin: "16px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22, fontWeight: 600 }}>
                <span>Total</span>
                <span className="price">₹{subtotal}</span>
              </div>
              <Link href="/checkout" className="btn btn-primary" style={{ width: "100%" }}>
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </section>

      <style jsx>{`
        @media (max-width: 860px) {
          .cart-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
