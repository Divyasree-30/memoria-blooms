import { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout from "../../components/AdminLayout";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, orders: 0, pendingReviews: 0, messages: 0, activeOffers: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/products?all=1").then((r) => r.json()),
      fetch("/api/orders").then((r) => r.json()),
      fetch("/api/reviews?all=1").then((r) => r.json()),
      fetch("/api/messages").then((r) => r.json()),
      fetch("/api/offers?all=1").then((r) => r.json()),
    ]).then(([products, orders, reviews, messages, offers]) => {
      setStats({
        products: Array.isArray(products) ? products.length : 0,
        orders: Array.isArray(orders) ? orders.length : 0,
        pendingReviews: Array.isArray(reviews) ? reviews.filter((r) => !r.approved).length : 0,
        messages: Array.isArray(messages) ? messages.filter((m) => !m.read).length : 0,
        activeOffers: Array.isArray(offers) ? offers.filter((o) => o.isActive).length : 0,
      });
      setRecentOrders(Array.isArray(orders) ? orders.slice(0, 6) : []);
      setLoading(false);
    });
  }, []);

  const cards = [
    { label: "Total Products", value: stats.products, href: "/admin/products", color: "var(--dusty-rose)" },
    { label: "Active Offers", value: stats.activeOffers, href: "/admin/offers", color: "#b9874a" },
    { label: "Total Orders", value: stats.orders, href: "/admin/orders", color: "#c9a876" },
    { label: "Pending Reviews", value: stats.pendingReviews, href: "/admin/reviews", color: "#6f8f6a" },
    { label: "Unread Messages", value: stats.messages, href: "/admin/messages", color: "#7e8fc0" },
  ];

  return (
    <AdminLayout title="Dashboard">
      <h1 className="serif" style={{ fontSize: "1.9rem", marginBottom: 6 }}>Dashboard</h1>
      <p style={{ color: "var(--ink-soft)", marginBottom: 30 }}>Welcome back — here's what's happening in your shop.</p>

      <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, marginBottom: 36 }}>
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="card" style={{ padding: 22, display: "block" }}>
            <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--ink-soft)" }}>{c.label}</p>
            <p className="serif" style={{ margin: "8px 0 0", fontSize: "2.1rem", color: c.color }}>
              {loading ? "…" : c.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="card" style={{ padding: 24, overflowX: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h3 className="serif" style={{ margin: 0 }}>Recent Orders</h3>
          <Link href="/admin/orders" style={{ fontSize: "0.85rem", color: "var(--dusty-rose-deep)" }}>View all →</Link>
        </div>
        {recentOrders.length === 0 ? (
          <p style={{ color: "var(--ink-soft)" }}>No orders yet.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem", minWidth: 520 }}>
            <thead>
              <tr style={{ textAlign: "left", color: "var(--ink-soft)", fontSize: "0.78rem" }}>
                <th style={{ padding: "8px 6px" }}>Order ID</th>
                <th style={{ padding: "8px 6px" }}>Customer</th>
                <th style={{ padding: "8px 6px" }}>Amount</th>
                <th style={{ padding: "8px 6px" }}>Payment</th>
                <th style={{ padding: "8px 6px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o._id} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "10px 6px", fontWeight: 500 }}>{o.orderId}</td>
                  <td style={{ padding: "10px 6px" }}>{o.customer?.name}</td>
                  <td style={{ padding: "10px 6px" }}>₹{o.subtotal}</td>
                  <td style={{ padding: "10px 6px", textTransform: "capitalize" }}>{o.paymentMethod}</td>
                  <td style={{ padding: "10px 6px" }}>
                    <span className="badge badge-pink" style={{ textTransform: "capitalize" }}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 1100px) {
          .stats-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 700px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 420px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </AdminLayout>
  );
}
