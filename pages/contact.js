import { useState } from "react";
import Layout from "../components/Layout";
import { useSiteSettings } from "../context/SettingsContext";

export default function ContactPage() {
  const { settings } = useSiteSettings();
  const [form, setForm] = useState({ name: "", whatsapp: "", productInterest: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    if (!form.name || !form.whatsapp || !form.message) {
      setStatus({ type: "error", message: "Please fill in your name, WhatsApp number and message." });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setForm({ name: "", whatsapp: "", productInterest: "", message: "" });
      setStatus({ type: "success", message: "Thank you! We've received your message and will get back to you on WhatsApp soon." });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout title="Contact Us" description="Get in touch with Memoria Blooms for custom bouquet orders and enquiries.">
      <section className="container" style={{ padding: "56px 24px 90px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <span className="eyebrow">We'd Love to Hear From You</span>
          <h1 className="serif" style={{ fontSize: "2.2rem", margin: "8px 0" }}>Contact Us</h1>
          <p style={{ color: "var(--ink-soft)" }}>Custom orders, bulk enquiries, or just want to say hello? Reach out below.</p>
        </div>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 44 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="card" style={{ padding: 24, display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ fontSize: "1.6rem" }}>📞</span>
              <div>
                <p style={{ margin: 0, fontWeight: 500 }}>Phone / WhatsApp</p>
                <a href={`tel:${settings.phone}`} style={{ color: "var(--ink-soft)" }}>{settings.phone}</a>
              </div>
            </div>
            <div className="card" style={{ padding: 24, display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ fontSize: "1.6rem" }}>📷</span>
              <div>
                <p style={{ margin: 0, fontWeight: 500 }}>Instagram</p>
                <a href={`https://instagram.com/${settings.instagram?.replace("@", "")}`} target="_blank" rel="noreferrer" style={{ color: "var(--ink-soft)" }}>
                  @{settings.instagram?.replace("@", "")}
                </a>
              </div>
            </div>
            <div className="card" style={{ padding: 24, display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ fontSize: "1.6rem" }}>✉️</span>
              <div>
                <p style={{ margin: 0, fontWeight: 500 }}>Email</p>
                <a href={`mailto:${settings.email}`} style={{ color: "var(--ink-soft)" }}>{settings.email}</a>
              </div>
            </div>
            <div className="card" style={{ padding: 24, display: "flex", gap: 14, alignItems: "center" }}>
              <span style={{ fontSize: "1.6rem" }}>📍</span>
              <div>
                <p style={{ margin: 0, fontWeight: 500 }}>Location</p>
                <p style={{ margin: 0, color: "var(--ink-soft)" }}>{settings.address}</p>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 30 }}>
            <h3 className="serif" style={{ marginTop: 0, marginBottom: 18 }}>Send Us a Message</h3>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label className="field-label">Your Name *</label>
                <input className="input" value={form.name} onChange={(e) => update("name", e.target.value)} />
              </div>
              <div>
                <label className="field-label">WhatsApp Number *</label>
                <input className="input" value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} />
              </div>
              <div>
                <label className="field-label">Product You're Interested In</label>
                <input
                  className="input"
                  placeholder="e.g. Rose Peony Bouquet"
                  value={form.productInterest}
                  onChange={(e) => update("productInterest", e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Message *</label>
                <textarea className="textarea" value={form.message} onChange={(e) => update("message", e.target.value)} />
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
                {submitting ? "Sending…" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <style jsx>{`
        @media (max-width: 860px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
