import Link from "next/link";
import { useSiteSettings } from "../context/SettingsContext";

export default function Footer() {
  const { settings } = useSiteSettings();

  return (
    <footer style={{ background: "var(--blush-deep)", marginTop: 80, borderTop: "1px solid var(--line)" }}>
      <div
        className="container footer-grid"
        style={{
          padding: "56px 24px 32px",
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr",
          gap: 40,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <img
              src="/images/logo.jpeg"
              alt="Memoria Blooms"
              style={{ height: 42, width: 42, borderRadius: "50%", objectFit: "cover" }}
            />
            <span className="serif" style={{ fontSize: "1.3rem" }}>
              Memoria Blooms
            </span>
          </div>
          <p style={{ color: "var(--ink-soft)", fontSize: "0.92rem", maxWidth: 320, lineHeight: 1.6 }}>
            Where memories blossom. Handmade artificial flower bouquets, boxed arrangements and gifts
            that keep their beauty forever.
          </p>
        </div>

        <div>
          <p className="eyebrow" style={{ marginBottom: 14 }}>Shop</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.92rem", color: "var(--ink-soft)" }}>
            <Link href="/products">All Bouquets</Link>
            <Link href="/offers">Offers</Link>
            <Link href="/about">About Us</Link>
            <Link href="/reviews">Customer Reviews</Link>
            <Link href="/track-order">Track My Order</Link>
            <Link href="/cart">My Cart</Link>
          </div>
        </div>

        <div>
          <p className="eyebrow" style={{ marginBottom: 14 }}>Get in touch</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.92rem", color: "var(--ink-soft)" }}>
            <a href={`tel:${settings.phone}`}>📞 {settings.phone}</a>
            <a href={`https://instagram.com/${settings.instagram?.replace("@", "")}`} target="_blank" rel="noreferrer">
              📷 @{settings.instagram?.replace("@", "")}
            </a>
            <a href={`mailto:${settings.email}`}>✉️ {settings.email}</a>
            <span>📍 {settings.address}</span>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid var(--line)", padding: "18px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "0.8rem", color: "var(--ink-soft)" }}>
          © {new Date().getFullYear()} Memoria Blooms — Where Memories Blossom
        </p>
      </div>

      <style jsx>{`
        @media (max-width: 760px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  );
}
