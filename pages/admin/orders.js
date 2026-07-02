import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

const STATUSES = ["placed", "confirmed", "packed", "shipped", "delivered", "cancelled"];
const PAYMENT_STATUSES = ["pending", "awaiting_verification", "paid", "failed"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState("all");

  function loadOrders() {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function updateOrder(orderId, field, value) {
    await fetch(`/api/orders/${orderId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    });
    loadOrders();
  }

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <AdminLayout title="Orders">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
        <div>
          <h1 className="serif" style={{ fontSize: "1.9rem", margin: 0 }}>Orders</h1>
          <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>All customer orders, payment status and delivery progress.</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
        {["all", ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={filter === s ? "btn btn-primary" : "btn btn-outline"}
            style={{ padding: "7px 16px", fontSize: "0.8rem", textTransform: "capitalize" }}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: "var(--ink-soft)" }}>Loading orders…</p>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-soft)" }}>No orders found.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {filtered.map((o) => (
            <div key={o._id} className="card" style={{ padding: 20 }}>
              <div
                className="order-row-head"
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", flexWrap: "wrap", gap: 12 }}
                onClick={() => setExpanded(expanded === o._id ? null : o._id)}
              >
                <div className="order-row-fields" style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
                  <div>
                    <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--ink-soft)" }}>Order ID</p>
                    <p className="serif" style={{ margin: 0, fontSize: "1.1rem" }}>{o.orderId}</p>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--ink-soft)" }}>Customer</p>
                    <p style={{ margin: 0 }}>{o.customer?.name}</p>
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--ink-soft)" }}>Amount</p>
                    <p className="price" style={{ margin: 0, fontSize: "1.05rem" }}>₹{o.subtotal}</p>
                  </div>
                  <span className="badge badge-pink" style={{ textTransform: "capitalize" }}>{o.status}</span>
                  <span className="badge badge-gray" style={{ textTransform: "capitalize" }}>{o.paymentMethod} · {o.paymentStatus.replace("_", " ")}</span>
                </div>
                <span style={{ color: "var(--ink-soft)" }}>{expanded === o._id ? "▲" : "▼"}</span>
              </div>

              {expanded === o._id && (
                <div style={{ marginTop: 18, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 18 }} className="order-detail-grid">
                    <div>
                      <p style={{ fontWeight: 500, marginBottom: 8 }}>Customer Details</p>
                      <p style={{ fontSize: "0.9rem", color: "var(--ink-soft)", lineHeight: 1.6, margin: 0 }}>
                        {o.customer?.name}<br />
                        📞 {o.customer?.phone}<br />
                        {o.customer?.email && <>✉️ {o.customer.email}<br /></>}
                        📍 {o.customer?.address}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontWeight: 500, marginBottom: 8 }}>Items</p>
                      {o.items.map((item, i) => (
                        <p key={i} style={{ fontSize: "0.9rem", color: "var(--ink-soft)", margin: "2px 0" }}>
                          {item.name} × {item.quantity} — ₹{item.price * item.quantity}
                        </p>
                      ))}
                      {o.paymentNote && (
                        <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginTop: 8 }}>
                          Transaction ref: <strong>{o.paymentNote}</strong>
                        </p>
                      )}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                    <div>
                      <label className="field-label">Order Status</label>
                      <select className="input" value={o.status} onChange={(e) => updateOrder(o.orderId, "status", e.target.value)} style={{ width: 200 }}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="field-label">Payment Status</label>
                      <select className="input" value={o.paymentStatus} onChange={(e) => updateOrder(o.orderId, "paymentStatus", e.target.value)} style={{ width: 220 }}>
                        {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s.replace("_", " ")}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 760px) {
          .order-detail-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </AdminLayout>
  );
}
