import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function Header() {
  const { totalCount } = useCart();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/products", label: "Shop" },
    { href: "/offers", label: "Offers" },
    { href: "/about", label: "About" },
    { href: "/reviews", label: "Reviews" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      style={{
        background: "var(--blush)",
        borderBottom: "1px solid var(--line)",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <div
        className="container header-inner"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px" }}
      >
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="/images/logo.jpeg"
            alt="Memoria Blooms logo"
            className="header-logo"
            style={{ height: 48, width: 48, borderRadius: "50%", objectFit: "cover" }}
          />
          <span className="serif brand-text" style={{ fontSize: "1.5rem", lineHeight: 1 }}>
            Memoria Blooms
          </span>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: 22 }} className="desktop-nav">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontSize: "0.92rem",
                color: router.pathname === l.href ? "var(--dusty-rose-deep)" : "var(--ink-soft)",
                fontWeight: 500,
                whiteSpace: "nowrap",
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/track-order" style={{ fontSize: "0.92rem", color: "var(--ink-soft)", fontWeight: 500, whiteSpace: "nowrap" }}>
            Track Order
          </Link>
          <Link href="/cart" className="btn btn-primary" style={{ padding: "10px 20px" }}>
            Cart{totalCount > 0 ? ` (${totalCount})` : ""}
          </Link>
        </nav>

        <button
          className="mobile-nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            fontSize: "1.6rem",
            color: "var(--ink)",
            cursor: "pointer",
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="mobile-menu" style={{ padding: "0 24px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ color: "var(--ink-soft)" }}>
              {l.label}
            </Link>
          ))}
          <Link href="/track-order" onClick={() => setOpen(false)} style={{ color: "var(--ink-soft)" }}>
            Track Order
          </Link>
          <Link href="/cart" onClick={() => setOpen(false)} className="btn btn-primary" style={{ width: "fit-content" }}>
            Cart{totalCount > 0 ? ` (${totalCount})` : ""}
          </Link>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-nav-toggle {
            display: inline-flex !important;
          }
        }
        @media (min-width: 901px) {
          .mobile-menu {
            display: none !important;
          }
        }
        @media (max-width: 420px) {
          .brand-text {
            font-size: 1.2rem !important;
          }
          .header-logo {
            height: 38px !important;
            width: 38px !important;
          }
        }
      `}</style>
    </header>
  );
}
