import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import StarRating from "../../components/StarRating";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("pending");

  function loadReviews() {
    fetch("/api/reviews?all=1")
      .then((r) => r.json())
      .then((data) => setReviews(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadReviews();
  }, []);

  async function setApproved(id, approved) {
    await fetch(`/api/reviews/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved }),
    });
    loadReviews();
  }

  async function handleDelete(id) {
    if (!confirm("Delete this review permanently?")) return;
    await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    loadReviews();
  }

  const filtered = reviews.filter((r) => {
    if (filter === "pending") return !r.approved;
    if (filter === "approved") return r.approved;
    return true;
  });

  return (
    <AdminLayout title="Reviews">
      <div style={{ marginBottom: 26 }}>
        <h1 className="serif" style={{ fontSize: "1.9rem", margin: 0 }}>Customer Reviews</h1>
        <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>Approve reviews to make them visible on the public site.</p>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
        {["pending", "approved", "all"].map((f) => (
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
        <p style={{ color: "var(--ink-soft)" }}>Loading reviews…</p>
      ) : filtered.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-soft)" }}>No reviews here.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {filtered.map((r) => (
            <div key={r._id} className="card mod-card" style={{ padding: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <p className="serif" style={{ margin: 0 }}>{r.name}</p>
                  <StarRating rating={r.rating} size={14} />
                  <span className={`badge ${r.approved ? "badge-green" : "badge-gray"}`}>{r.approved ? "Approved" : "Pending"}</span>
                </div>
                <p style={{ margin: 0, color: "var(--ink-soft)", lineHeight: 1.6 }}>{r.comment}</p>
                <p style={{ margin: "8px 0 0", fontSize: "0.78rem", color: "var(--ink-soft)" }}>{new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                {!r.approved ? (
                  <button className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.82rem" }} onClick={() => setApproved(r._id, true)}>Approve</button>
                ) : (
                  <button className="btn btn-outline" style={{ padding: "8px 16px", fontSize: "0.82rem" }} onClick={() => setApproved(r._id, false)}>Unapprove</button>
                )}
                <button className="btn-ghost" style={{ color: "#a14b4b" }} onClick={() => handleDelete(r._id)}>Delete</button>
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
