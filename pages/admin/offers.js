import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

const EMPTY_FORM = {
  title: "",
  description: "",
  highlight: "",
  offerPrice: "",
  originalPrice: "",
  image: "",
  validTill: "",
  isActive: true,
  order: 0,
};

export default function AdminOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function loadOffers() {
    fetch("/api/offers?all=1")
      .then((r) => r.json())
      .then((data) => setOffers(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadOffers();
  }, []);

  function openNewForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function openEditForm(o) {
    setForm({
      title: o.title,
      description: o.description || "",
      highlight: o.highlight || "",
      offerPrice: o.offerPrice ?? "",
      originalPrice: o.originalPrice ?? "",
      image: o.image || "",
      validTill: o.validTill ? o.validTill.slice(0, 10) : "",
      isActive: o.isActive !== false,
      order: o.order ?? 0,
    });
    setEditingId(o._id);
    setError("");
    setShowForm(true);
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const dataUrl = await fileToDataUrl(file);
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      setForm((f) => ({ ...f, image: data.url }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.title) {
      setError("Offer title is required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        offerPrice: form.offerPrice !== "" ? Number(form.offerPrice) : null,
        originalPrice: form.originalPrice !== "" ? Number(form.originalPrice) : null,
        order: Number(form.order) || 0,
        validTill: form.validTill || null,
      };
      const url = editingId ? `/api/offers/${editingId}` : "/api/offers";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save offer.");
      setShowForm(false);
      loadOffers();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this offer? This cannot be undone.")) return;
    await fetch(`/api/offers/${id}`, { method: "DELETE" });
    loadOffers();
  }

  async function toggleActive(o) {
    await fetch(`/api/offers/${o._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !o.isActive }),
    });
    loadOffers();
  }

  return (
    <AdminLayout title="Offers">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 className="serif" style={{ fontSize: "1.9rem", margin: 0 }}>Offers</h1>
          <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>Create promotional offers shown on your public Offers page.</p>
        </div>
        <button className="btn btn-primary" onClick={openNewForm}>+ Add Offer</button>
      </div>

      {showForm && (
        <div className="card" style={{ padding: 28, marginBottom: 30 }}>
          <h3 className="serif" style={{ marginTop: 0 }}>{editingId ? "Edit Offer" : "New Offer"}</h3>
          <form onSubmit={handleSubmit} className="offer-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <label className="field-label">Offer Title *</label>
              <input className="input" placeholder="e.g. Valentine's Bouquet Sale" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Highlight Tag</label>
              <input className="input" placeholder="e.g. Flat 20% Off / Buy 1 Get 1" value={form.highlight} onChange={(e) => setForm((f) => ({ ...f, highlight: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Offer Price (₹)</label>
              <input className="input" type="number" value={form.offerPrice} onChange={(e) => setForm((f) => ({ ...f, offerPrice: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Original Price (₹, optional — shown struck through)</label>
              <input className="input" type="number" value={form.originalPrice} onChange={(e) => setForm((f) => ({ ...f, originalPrice: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Valid Till (optional)</label>
              <input className="input" type="date" value={form.validTill} onChange={(e) => setForm((f) => ({ ...f, validTill: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Display Order</label>
              <input className="input" type="number" value={form.order} onChange={(e) => setForm((f) => ({ ...f, order: e.target.value }))} />
            </div>
            <div style={{ display: "flex", alignItems: "center", paddingTop: 26 }}>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.9rem" }}>
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} />
                Visible to customers
              </label>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label">Description / Details</label>
              <textarea className="textarea" placeholder="Describe what this offer includes…" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label">Offer Image</label>
              {form.image && (
                <div style={{ position: "relative", width: 140, marginBottom: 12 }}>
                  <img src={form.image} alt="" style={{ width: 140, height: 140, objectFit: "cover", borderRadius: 12, border: "1px solid var(--line)" }} />
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, image: "" }))}
                    style={{
                      position: "absolute", top: -8, right: -8, background: "var(--dusty-rose-deep)", color: "#fff",
                      border: "none", borderRadius: "50%", width: 22, height: 22, cursor: "pointer", fontSize: "0.75rem",
                    }}
                  >
                    ✕
                  </button>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
              {uploading && <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginTop: 8 }}>Uploading to Cloudinary…</p>}
            </div>

            {error && (
              <div style={{ gridColumn: "1 / -1" }}>
                <p style={{ fontSize: "0.85rem", padding: "10px 14px", borderRadius: 10, background: "#fbeaea", color: "#a14b4b" }}>{error}</p>
              </div>
            )}

            <div style={{ gridColumn: "1 / -1", display: "flex", gap: 12 }}>
              <button className="btn btn-primary" type="submit" disabled={saving || uploading}>
                {saving ? "Saving…" : editingId ? "Save Changes" : "Create Offer"}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p style={{ color: "var(--ink-soft)" }}>Loading offers…</p>
      ) : offers.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--ink-soft)" }}>
          No offers yet. Click "Add Offer" to create your first promotion.
        </div>
      ) : (
        <div className="offers-admin-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {offers.map((o) => (
            <div key={o._id} className="card" style={{ overflow: "hidden" }}>
              <div style={{ aspectRatio: "16/10", background: "var(--blush-deep)", overflow: "hidden" }}>
                <img src={o.image || "/images/logo.jpeg"} alt="" style={{ width: "100%", height: "100%", objectFit: o.image ? "cover" : "contain", padding: o.image ? 0 : 30 }} />
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                  <p className="serif" style={{ margin: 0, fontSize: "1.1rem" }}>{o.title}</p>
                  <button
                    onClick={() => toggleActive(o)}
                    className={`badge ${o.isActive ? "badge-green" : "badge-gray"}`}
                    style={{ border: "none", cursor: "pointer", flexShrink: 0 }}
                  >
                    {o.isActive ? "Live" : "Hidden"}
                  </button>
                </div>
                {o.highlight && <span className="badge badge-pink" style={{ marginBottom: 8, display: "inline-block" }}>{o.highlight}</span>}
                <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", margin: "8px 0", lineHeight: 1.5 }}>{o.description}</p>
                {(o.offerPrice || o.originalPrice) && (
                  <div style={{ marginBottom: 10 }}>
                    {o.originalPrice ? <span className="price-strike">₹{o.originalPrice}</span> : null}
                    {o.offerPrice ? <span className="price">₹{o.offerPrice}</span> : null}
                  </div>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-ghost" style={{ color: "var(--dusty-rose-deep)", padding: "4px 8px" }} onClick={() => openEditForm(o)}>Edit</button>
                  <button className="btn-ghost" style={{ color: "#a14b4b", padding: "4px 8px" }} onClick={() => handleDelete(o._id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        @media (max-width: 900px) {
          .offers-admin-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 760px) {
          .offer-form-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .offers-admin-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </AdminLayout>
  );
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
