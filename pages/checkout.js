import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Layout from "../components/Layout";
import { useCart } from "../context/CartContext";
import { useSiteSettings } from "../context/SettingsContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart, hydrated } = useCart();
  const { settings } = useSiteSettings();
  const router = useRouter();

  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });
  const paymentMethod = "online";
  const [paymentNote, setPaymentNote] = useState("");
  const [confirmedPaid, setConfirmedPaid] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.phone || !form.address) {
      setError("Please fill in your name, phone number and delivery address.");
      return;
    }
    if (!confirmedPaid) {
      setError("Please confirm you've completed the payment via QR code before placing the order.");
      return;
    }
    if (!paymentNote.trim()) {
      setError("Please enter your UPI Transaction / UTR Reference Number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: form,
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
          subtotal,
          paymentMethod,
          paymentNote,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not place order.");
      setPlacedOrder(data);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (placedOrder) {
    return (
      <Layout title="Order Placed">
        <section className="container" style={{ padding: "70px 24px", maxWidth: 620, margin: "0 auto" }}>
          <div className="card" style={{ padding: 44, textAlign: "center" }}>
            <div style={{ fontSize: "2.6rem", marginBottom: 10 }}>🌸</div>
            <h1 className="serif" style={{ fontSize: "1.9rem", marginBottom: 12 }}>Thank you, {placedOrder.customer.name}!</h1>
            <p style={{ color: "var(--ink-soft)", marginBottom: 24, lineHeight: 1.6 }}>
              Your order has been placed successfully. Please save your order ID to track its status anytime.
            </p>
            <div className="badge badge-pink" style={{ fontSize: "1.1rem", padding: "10px 22px", marginBottom: 24 }}>
              {placedOrder.orderId}
            </div>
            <p style={{ color: "var(--ink-soft)", fontSize: "0.9rem", marginBottom: 28 }}>
              Payment method: Online Payment (UPI QR) — we'll confirm your payment shortly.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Link href={`/track-order?id=${placedOrder.orderId}`} className="btn btn-primary">Track this Order</Link>
              <Link href="/products" className="btn btn-outline">Continue Shopping</Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (hydrated && items.length === 0) {
    return (
      <Layout title="Checkout">
        <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
          <h2 className="serif">Your cart is empty</h2>
          <p style={{ color: "var(--ink-soft)", marginBottom: 22 }}>Add a few bouquets before checking out.</p>
          <Link href="/products" className="btn btn-primary">Shop Bouquets</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Checkout">
      <section className="container" style={{ padding: "48px 24px 90px" }}>
        <h1 className="serif" style={{ fontSize: "2.2rem", marginBottom: 28 }}>Checkout</h1>

        <form onSubmit={handleSubmit} className="checkout-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 36 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div className="card" style={{ padding: 26 }}>
              <h3 className="serif" style={{ marginTop: 0, marginBottom: 18 }}>Delivery Details</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div>
                  <label className="field-label">Full Name *</label>
                  <input className="input" value={form.name} onChange={(e) => update("name", e.target.value)} required />
                </div>
                <div>
                  <label className="field-label">Phone Number *</label>
                  <input className="input" value={form.phone} onChange={(e) => update("phone", e.target.value)} required />
                </div>
                <div>
                  <label className="field-label">Email (optional)</label>
                  <input className="input" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} />
                </div>
                <div>
                  <label className="field-label">Delivery Address *</label>
                  <textarea className="textarea" value={form.address} onChange={(e) => update("address", e.target.value)} required />
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 26 }}>
              <h3 className="serif" style={{ marginTop: 0, marginBottom: 18 }}>Payment Method</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span>
                    <strong>Online Payment (UPI / QR Code)</strong>
                    <br />
                    <span style={{ fontSize: "0.85rem", color: "var(--ink-soft)" }}>Scan our QR code and pay instantly.</span>
                  </span>
                </div>

                <div style={{ background: "var(--blush)", borderRadius: 16, padding: 20, marginTop: 6 }}>
                    {settings.qrCodeImage ? (
                      <img src={settings.qrCodeImage} alt="Payment QR code" style={{ width: 180, margin: "0 auto 14px", borderRadius: 12 }} />
                    ) : (
                      <p style={{ fontSize: "0.85rem", color: "var(--ink-soft)", marginBottom: 14 }}>
                        QR code coming soon. Please contact us via WhatsApp at {settings.phone} to complete online payment.
                      </p>
                    )}
                    <div style={{ marginBottom: 12 }}>
                      <label className="field-label">
  Transaction / UTR Reference Number *
</label>
<input
  className="input"
  value={paymentNote}
  onChange={(e) => setPaymentNote(e.target.value)}
  placeholder="e.g. 416783920145"
  required
/>
                    </div>
                    <label style={{ display: "flex", gap: 8, fontSize: "0.88rem", alignItems: "flex-start" }}>
                      <input type="checkbox" checked={confirmedPaid} onChange={(e) => setConfirmedPaid(e.target.checked)} style={{ marginTop: 3 }} />
                      I have completed the payment via the QR code above.
                    </label>
                  </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 26, alignSelf: "start" }}>
            <h3 className="serif" style={{ marginTop: 0 }}>Order Summary</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
              {items.map((i) => (
                <div key={i.productId} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                  <span>{i.name} × {i.quantity}</span>
                  <span>₹{i.price * i.quantity}</span>
                </div>
              ))}
            </div>
            <div className="divider" style={{ margin: "14px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22, fontWeight: 600 }}>
              <span>Total</span>
              <span className="price">₹{subtotal}</span>
            </div>
            {error && (
              <p style={{ color: "#a14b4b", fontSize: "0.85rem", marginBottom: 14, background: "#fbeaea", padding: "10px 14px", borderRadius: 10 }}>
                {error}
              </p>
            )}
            <button
  type="submit"
  className="btn btn-primary"
  style={{ width: "100%" }}
  disabled={submitting || !paymentNote.trim() || !confirmedPaid}
>
              {submitting ? "Placing Order…" : "Place Order"}
            </button>
          </div>
        </form>
      </section>

      <style jsx>{`
        @media (max-width: 900px) {
          .checkout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Layout>
  );
}
