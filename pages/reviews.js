import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StarRating from "../components/StarRating";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", rating: 5, comment: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function loadReviews() {
    fetch("/api/reviews")
      .then((r) => r.json())
      .then((data) => setReviews(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadReviews();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (!form.name || !form.comment) {
      setStatus({ type: "error", message: "Please add your name and a comment." });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit review.");
      setForm({ name: "", rating: 5, comment: "" });
      setStatus({ type: "success", message: "Thank you! Your review has been submitted and will appear here once approved." });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout title="Customer Reviews">
      <section className="container" style={{ padding: "56px 24px 90px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <span className="eyebrow">Kind Words</span>
          <h1 className="serif" style={{ fontSize: "2.2rem", margin: "8px 0" }}>Customer Reviews</h1>
          <p style={{ color: "var(--ink-soft)" }}>Real feedback from people who've ordered our bouquets.</p>
        </div>

        <div className="reviews-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 44 }}>
          <div>
            {loading ? (
              <p style={{ color: "var(--ink-soft)" }}>Loading reviews…</p>
            ) : reviews.length === 0 ? (
              <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-soft)" }}>
                No reviews yet — be the first to share your experience!
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {reviews.map((r) => (
                  <div key={r._id} className="card" style={{ padding: 24 }}>
                    <StarRating rating={r.rating} />
                    <p style={{ margin: "12px 0", color: "var(--ink-soft)", lineHeight: 1.6 }}>“{r.comment}”</p>
                    <p className="serif" style={{ margin: 0 }}>— {r.name}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card" style={{ padding: 28, alignSelf: "start" }}>
            <h3 className="serif" style={{ marginTop: 0, marginBottom: 18 }}>Write a Review</h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label className="field-label">Your Name *</label>
                <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label className="field-label">Rating</label>
                <div style={{ display: "flex", gap: 6 }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setForm((f) => ({ ...f, rating: n }))}
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                      aria-label={`${n} stars`}
                    >
                      <svg width={26} height={26} viewBox="0 0 24 24" fill={n <= form.rating ? "#d88a8a" : "#ecd9d3"}>
                        <path d="M12 .8l3.6 7.3 8 .9-5.9 5.5 1.5 7.9L12 18.6l-7.2 3.8 1.5-7.9L.4 9l8-.9z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="field-label">Your Review *</label>
                <textarea className="textarea" value={form.comment} onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))} />
              </div>
              {status.message && (
                <p
                  style={{
                    fontSize: "0.85rem",
                    padding: "10px 14px",
                    borderRadius: 10,
                    background: status.type === "error" ? "#fbeaea" : "#eaf1e8",
                    color: status.type === "error" ? "#a14b4b" : "#3f5a3a",
                  }}
                >
                  {status.message}
                </p>
              )}
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit Review"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 860px) {
          .reviews-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
