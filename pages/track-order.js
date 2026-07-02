import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";

const STEPS = ["placed", "confirmed", "packed", "shipped", "delivered"];
const STEP_LABELS = {
  placed: "Order Placed",
  confirmed: "Confirmed",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
};

export default function TrackOrderPage() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (router.query.id) {
      setOrderId(router.query.id);
      lookup(router.query.id);
    }
  }, [router.query.id]);

  async function lookup(id) {
    setError("");
    setOrder(null);
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${id}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order not found.");
      setOrder(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (orderId.trim()) lookup(orderId.trim());
  }

  const stepIndex = order && order.status !== "cancelled" ? STEPS.indexOf(order.status) : -1;

  return (
    <Layout title="Track Your Order">
      <section className="container" style={{ padding: "56px 24px 90px", maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <span className="eyebrow">Order Status</span>
          <h1 className="serif" style={{ fontSize: "2.2rem", margin: "8px 0" }}>Track Your Order</h1>
          <p style={{ color: "var(--ink-soft)" }}>Enter the order ID you received at checkout (e.g. MB-7K2P9X)</p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 12, marginBottom: 32 }}>
          <input
            className="input"
            placeholder="MB-XXXXXX"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value.toUpperCase())}
          />
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Searching…" : "Track"}
          </button>
        </form>

        {error && (
          <p style={{ color: "#a14b4b", background: "#fbeaea", padding: "12px 16px", borderRadius: 10, marginBottom: 24 }}>
            {error}
          </p>
        )}

        {order && (
          <div className="card" style={{ padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "0.85rem" }}>Order ID</p>
                <p className="serif" style={{ margin: 0, fontSize: "1.3rem" }}>{order.orderId}</p>
              </div>
              <span className={`badge ${order.status === "cancelled" ? "badge-gray" : "badge-pink"}`}>
                {order.status === "cancelled" ? "Cancelled" : STEP_LABELS[order.status]}
              </span>
            </div>

            {order.status !== "cancelled" && (
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 28, position: "relative" }}>
                {STEPS.map((s, i) => (
                  <div key={s} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        margin: "0 auto 8px",
                        background: i <= stepIndex ? "var(--dusty-rose)" : "var(--line)",
                      }}
                    />
                    <p style={{ fontSize: "0.72rem", color: i <= stepIndex ? "var(--ink)" : "var(--ink-soft)" }}>{STEP_LABELS[s]}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="divider" style={{ margin: "16px 0" }} />

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {order.items.map((item, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                  <span>{item.name} × {item.quantity}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="divider" style={{ margin: "16px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontWeight: 500 }}>Total</span>
              <span className="price">₹{order.subtotal}</span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", margin: "4px 0" }}>
              Payment: Online (UPI QR) — {order.paymentStatus.replace("_", " ")}
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", margin: "4px 0" }}>
              Delivering to: {order.customer.address}
            </p>
          </div>
        )}
      </section>
    </Layout>
  );
}
