import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  function loadMessages() {
    fetch("/api/messages")
      .then((r) => r.json())
      .then((data) => setMessages(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function markRead(id, read) {
    await fetch(`/api/messages/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
    loadMessages();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this message permanently?")) return;
    await fetch(`/api/messages/${id}`, { method: "DELETE" });
    loadMessages();
  }

  const filtered = messages.filter((m) => {
    if (filter === "unread") return !m.read;
    if (filter === "read") return m.read;
    return true;
  });

  return (
    <AdminLayout title="Messages">
      <div style={{ marginBottom: 26 }}>
        <h1 className="serif" style={{ fontSize: "1.9rem", margin: 0 }}>Customer Messages</h1>
        <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>Enquiries submitted from the Contact page.</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
        {["all", "unread", "read"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "btn btn-primary" : "btn btn-outline"}
            style={{ padding: "7px 18px", fontSize: "0.8rem", textTransform: "capitalize" }}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: "var(--ink-soft)" }}>Loading messages…</p>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-soft)" }}>No messages here.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {filtered.map((m) => (
            <div key={m._id} className="card mod-card" style={{ padding: 20, display: "flex", justifyContent: "space-between", gap: 20 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <p className="serif" style={{ margin: 0 }}>{m.name}</p>
                  {!m.read && <span className="badge badge-pink">New</span>}
                  {m.productInterest && <span className="badge badge-gray">Interested in: {m.productInterest}</span>}
                </div>
                <p style={{ margin: "0 0 8px", color: "var(--ink-soft)", lineHeight: 1.6 }}>{m.message}</p>
                <p style={{ margin: 0, fontSize: "0.85rem" }}>
                  📞 <a href={`https://wa.me/${m.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" style={{ color: "var(--dusty-rose-deep)" }}>
                    {m.whatsapp} (WhatsApp)
                  </a>
                </p>
                <p style={{ margin: "6px 0 0", fontSize: "0.78rem", color: "var(--ink-soft)" }}>{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexShrink: 0, alignItems: "flex-start" }}>
                <button
                  className="btn btn-outline"
                  style={{ padding: "8px 16px", fontSize: "0.82rem" }}
                  onClick={() => markRead(m._id, !m.read)}
                >
                  Mark as {m.read ? "Unread" : "Read"}
                </button>
                <button className="btn-ghost" style={{ color: "#a14b4b" }} onClick={() => handleDelete(m._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 600px) {
          .mod-card {
            flex-direction: column !important;
          }
        }
      `}</style>
    </AdminLayout>
  );
}
