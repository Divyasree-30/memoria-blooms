import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

export default function AdminSettings() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const [credForm, setCredForm] = useState({ currentPassword: "", newUsername: "", newPassword: "", confirmPassword: "" });
  const [credSaving, setCredSaving] = useState(false);
  const [credStatus, setCredStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then(setSettings);
  }, []);

  function update(field, value) {
    setSettings((s) => ({ ...s, [field]: value }));
  }

  async function handleQrUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: dataUrl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      update("qrCodeImage", data.url);
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save settings.");
      setSettings(data);
      setStatus({ type: "success", message: "Settings saved successfully." });
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleCredSubmit(e) {
    e.preventDefault();
    setCredStatus({ type: "", message: "" });
    if (!credForm.currentPassword) {
      setCredStatus({ type: "error", message: "Enter your current password to confirm changes." });
      return;
    }
    if (credForm.newPassword && credForm.newPassword !== credForm.confirmPassword) {
      setCredStatus({ type: "error", message: "New password and confirmation do not match." });
      return;
    }
    setCredSaving(true);
    try {
      const res = await fetch("/api/auth/change-credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update credentials.");
      setCredStatus({ type: "success", message: `Login details updated. Username is now "${data.username}".` });
      setCredForm({ currentPassword: "", newUsername: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setCredStatus({ type: "error", message: err.message });
    } finally {
      setCredSaving(false);
    }
  }

  if (!settings) {
    return (
      <AdminLayout title="Settings">
        <p style={{ color: "var(--ink-soft)" }}>Loading settings…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Settings">
      <div style={{ marginBottom: 26 }}>
        <h1 className="serif" style={{ fontSize: "1.9rem", margin: 0 }}>Settings</h1>
        <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>Update what customers see, and manage your admin login.</p>
      </div>

      <div className="settings-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* SITE CONTENT */}
        <form onSubmit={handleSave} className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 className="serif" style={{ margin: 0 }}>Public Site Content</h3>

          <div>
            <label className="field-label">Hero Headline</label>
            <input className="input" value={settings.heroHeadline} onChange={(e) => update("heroHeadline", e.target.value)} />
          </div>
          <div>
            <label className="field-label">Hero Subtext</label>
            <textarea className="textarea" value={settings.heroSubtext} onChange={(e) => update("heroSubtext", e.target.value)} />
          </div>

          <div className="divider" />

          <div>
            <label className="field-label">Phone Number</label>
            <input className="input" value={settings.phone} onChange={(e) => update("phone", e.target.value)} />
          </div>
          <div>
            <label className="field-label">Instagram Username</label>
            <input className="input" value={settings.instagram} onChange={(e) => update("instagram", e.target.value)} />
          </div>
          <div>
            <label className="field-label">Email Address</label>
            <input className="input" type="email" value={settings.email} onChange={(e) => update("email", e.target.value)} />
          </div>
          <div>
            <label className="field-label">Address</label>
            <input className="input" value={settings.address} onChange={(e) => update("address", e.target.value)} />
          </div>

          <div className="divider" />

          <div>
            <label className="field-label">Payment QR Code (UPI)</label>
            {settings.qrCodeImage && (
              <img src={settings.qrCodeImage} alt="QR code" style={{ width: 140, marginBottom: 10, borderRadius: 12, border: "1px solid var(--line)" }} />
            )}
            <input type="file" accept="image/*" onChange={handleQrUpload} disabled={uploading} />
            {uploading && <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginTop: 8 }}>Uploading…</p>}
            <p style={{ fontSize: "0.78rem", color: "var(--ink-soft)", marginTop: 8 }}>
              This QR code is shown to customers at checkout when they choose Online Payment.
            </p>
          </div>

          {status.message && (
            <p style={{ fontSize: "0.85rem", padding: "10px 14px", borderRadius: 10, background: status.type === "error" ? "#fbeaea" : "#eaf1e8", color: status.type === "error" ? "#a14b4b" : "#3f5a3a" }}>
              {status.message}
            </p>
          )}

          <button className="btn btn-primary" type="submit" disabled={saving || uploading}>
            {saving ? "Saving…" : "Save Settings"}
          </button>
        </form>

        {/* CREDENTIALS */}
        <form onSubmit={handleCredSubmit} className="card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 16, alignSelf: "start" }}>
          <h3 className="serif" style={{ margin: 0 }}>Admin Login Credentials</h3>
          <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", margin: 0 }}>
            Change the username and/or password used to access this admin panel.
          </p>

          <div>
            <label className="field-label">Current Password *</label>
            <input className="input" type="password" value={credForm.currentPassword} onChange={(e) => setCredForm((f) => ({ ...f, currentPassword: e.target.value }))} />
          </div>
          <div>
            <label className="field-label">New Username (optional)</label>
            <input className="input" value={credForm.newUsername} onChange={(e) => setCredForm((f) => ({ ...f, newUsername: e.target.value }))} />
          </div>
          <div>
            <label className="field-label">New Password (optional, min 6 characters)</label>
            <input className="input" type="password" value={credForm.newPassword} onChange={(e) => setCredForm((f) => ({ ...f, newPassword: e.target.value }))} />
          </div>
          <div>
            <label className="field-label">Confirm New Password</label>
            <input className="input" type="password" value={credForm.confirmPassword} onChange={(e) => setCredForm((f) => ({ ...f, confirmPassword: e.target.value }))} />
          </div>

          {credStatus.message && (
            <p style={{ fontSize: "0.85rem", padding: "10px 14px", borderRadius: 10, background: credStatus.type === "error" ? "#fbeaea" : "#eaf1e8", color: credStatus.type === "error" ? "#a14b4b" : "#3f5a3a" }}>
              {credStatus.message}
            </p>
          )}

          <button className="btn btn-primary" type="submit" disabled={credSaving}>
            {credSaving ? "Updating…" : "Update Login Details"}
          </button>
        </form>
      </div>

      <style jsx>{`
        @media (max-width: 860px) {
          .settings-grid {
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
