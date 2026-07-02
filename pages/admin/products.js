import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

const CATEGORIES = ["All" , "Bouquet", "Key Chain", "Hair Accessories", "Decor Items", "Other"];

const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  compareAtPrice: "",
  category: "Bouquet",
  images: [],
  stock: 999,
  featured: false,
  isActive: true,
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function loadProducts() {
    fetch("/api/products?all=1")
      .then((r) => r.json())
      .then((data) => setProducts(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function openNewForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setError("");
    setShowForm(true);
  }

  function openEditForm(p) {
    setForm({
      name: p.name,
      description: p.description || "",
      price: p.price,
      compareAtPrice: p.compareAtPrice || "",
      category: p.category,
      images: p.images || [],
      stock: p.stock ?? 999,
      featured: !!p.featured,
      isActive: p.isActive !== false,
    });
    setEditingId(p._id);
    setError("");
    setShowForm(true);
  }

  async function handleImageUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setError("");
    try {
      for (const file of files) {
        const dataUrl = await fileToDataUrl(file);
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: dataUrl }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed.");
        setForm((f) => ({ ...f, images: [...f.images, data.url] }));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function removeImage(url) {
    setForm((f) => ({ ...f, images: f.images.filter((i) => i !== url) }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.name || !form.price) {
      setError("Name and price are required.");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : null,
        stock: Number(form.stock) || 0,
      };
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save product.");
      setShowForm(false);
      loadProducts();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    loadProducts();
  }

  async function toggleActive(p) {
    await fetch(`/api/products/${p._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !p.isActive }),
    });
    loadProducts();
  }

  return (
    <AdminLayout title="Products">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
        <div>
          <h1 className="serif" style={{ fontSize: "1.9rem", margin: 0 }}>Products</h1>
          <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>Manage your bouquets, prices, photos and stock.</p>
        </div>
        <button className="btn btn-primary" onClick={openNewForm}>+ Add Product</button>
      </div>

      {showForm && (
        <div className="card" style={{ padding: 28, marginBottom: 30 }}>
          <h3 className="serif" style={{ marginTop: 0 }}>{editingId ? "Edit Product" : "New Product"}</h3>
          <form onSubmit={handleSubmit} className="product-form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <label className="field-label">Product Name *</label>
              <input className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Category</label>
              <select className="input" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label">Price (₹) *</label>
              <input className="input" type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Compare-at Price (₹, optional)</label>
              <input className="input" type="number" value={form.compareAtPrice} onChange={(e) => setForm((f) => ({ ...f, compareAtPrice: e.target.value }))} />
            </div>
            <div>
              <label className="field-label">Stock Quantity</label>
              <input className="input" type="number" value={form.stock} onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 22, paddingTop: 26 }}>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.9rem" }}>
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))} />
                Featured on homepage
              </label>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.9rem" }}>
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))} />
                Visible to customers
              </label>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label">Description</label>
              <textarea className="textarea" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label className="field-label">Product Photos</label>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 12 }}>
                {form.images.map((img) => (
                  <div key={img} style={{ position: "relative" }}>
                    <img src={img} alt="" style={{ width: 84, height: 84, objectFit: "cover", borderRadius: 12, border: "1px solid var(--line)" }} />
                    <button
                      type="button"
                      onClick={() => removeImage(img)}
                      style={{
                        position: "absolute", top: -8, right: -8, background: "var(--dusty-rose-deep)", color: "#fff",
                        border: "none", borderRadius: "50%", width: 22, height: 22, cursor: "pointer", fontSize: "0.75rem",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} disabled={uploading} />
              {uploading && <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginTop: 8 }}>Uploading to Cloudinary…</p>}
            </div>

            {error && (
              <div style={{ gridColumn: "1 / -1" }}>
                <p style={{ fontSize: "0.85rem", padding: "10px 14px", borderRadius: 10, background: "#fbeaea", color: "#a14b4b" }}>{error}</p>
              </div>
            )}

            <div style={{ gridColumn: "1 / -1", display: "flex", gap: 12 }}>
              <button className="btn btn-primary" type="submit" disabled={saving || uploading}>
                {saving ? "Saving…" : editingId ? "Save Changes" : "Create Product"}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflowX: "auto" }}>
        {loading ? (
          <p style={{ padding: 24, color: "var(--ink-soft)" }}>Loading products…</p>
        ) : products.length === 0 ? (
          <p style={{ padding: 24, color: "var(--ink-soft)" }}>No products yet. Click "Add Product" to create your first listing.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem", minWidth: 640 }}>
            <thead>
              <tr style={{ textAlign: "left", color: "var(--ink-soft)", fontSize: "0.78rem", background: "var(--blush)" }}>
                <th style={{ padding: "12px 16px" }}>Photo</th>
                <th style={{ padding: "12px 16px" }}>Name</th>
                <th style={{ padding: "12px 16px" }}>Category</th>
                <th style={{ padding: "12px 16px" }}>Price</th>
                <th style={{ padding: "12px 16px" }}>Stock</th>
                <th style={{ padding: "12px 16px" }}>Status</th>
                <th style={{ padding: "12px 16px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} style={{ borderTop: "1px solid var(--line)" }}>
                  <td style={{ padding: "10px 16px" }}>
                    <img
                      src={p.images?.[0] || "/images/logo.jpeg"}
                      alt=""
                      style={{ width: 48, height: 48, borderRadius: 10, objectFit: "cover" }}
                    />
                  </td>
                  <td style={{ padding: "10px 16px", fontWeight: 500 }}>
                    {p.name} {p.featured && <span className="badge badge-pink" style={{ marginLeft: 6 }}>Featured</span>}
                  </td>
                  <td style={{ padding: "10px 16px" }}>{p.category}</td>
                  <td style={{ padding: "10px 16px" }}>₹{p.price}</td>
                  <td style={{ padding: "10px 16px" }}>{p.stock}</td>
                  <td style={{ padding: "10px 16px" }}>
                    <button
                      onClick={() => toggleActive(p)}
                      className={`badge ${p.isActive ? "badge-green" : "badge-gray"}`}
                      style={{ border: "none", cursor: "pointer" }}
                    >
                      {p.isActive ? "Visible" : "Hidden"}
                    </button>
                  </td>
                  <td style={{ padding: "10px 16px" }}>
                    <button className="btn-ghost" style={{ color: "var(--dusty-rose-deep)", padding: "4px 8px" }} onClick={() => openEditForm(p)}>Edit</button>
                    <button className="btn-ghost" style={{ color: "#a14b4b", padding: "4px 8px" }} onClick={() => handleDelete(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 760px) {
          .product-form-grid {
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
