import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import Head from "next/head";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/products", label: "Products", icon: "🌸" },
  { href: "/admin/offers", label: "Offers", icon: "🏷️" },
  { href: "/admin/orders", label: "Orders", icon: "📦" },
  { href: "/admin/reviews", label: "Reviews", icon: "⭐" },
  { href: "/admin/messages", label: "Messages", icon: "✉️" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export default function AdminLayout({ children, title }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => data && setUsername(data.username));
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [router.pathname]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <>
      <Head>
        <title>{title ? `${title} | Admin` : "Admin"} — Memoria Blooms</title>
      </Head>
      <div className="admin-shell" style={{ display: "flex", minHeight: "100vh", background: "var(--blush)" }}>
        <div
          className="admin-topbar"
          style={{ display: "none", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", background: "var(--cream-card)", borderBottom: "1px solid var(--line)" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src="/images/logo.jpeg" alt="" style={{ height: 34, width: 34, borderRadius: "50%", objectFit: "cover" }} />
            <span className="serif" style={{ fontSize: "1.05rem" }}>Memoria Admin</span>
          </div>
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle admin menu"
            style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "var(--ink)" }}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        <aside
          className="admin-sidebar"
          style={{
            width: 240,
            background: "var(--cream-card)",
            borderRight: "1px solid var(--line)",
            padding: "26px 18px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 30, padding: "0 6px" }}>
            <img src="/images/logo.jpeg" alt="" style={{ height: 38, width: 38, borderRadius: "50%", objectFit: "cover" }} />
            <span className="serif" style={{ fontSize: "1.15rem" }}>Memoria Admin</span>
          </div>
          <nav style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
            {NAV.map((item) => {
              const active = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "11px 14px",
                    borderRadius: 12,
                    fontSize: "0.92rem",
                    fontWeight: 500,
                    background: active ? "var(--blush-deep)" : "transparent",
                    color: active ? "var(--dusty-rose-deep)" : "var(--ink-soft)",
                  }}
                >
                  <span>{item.icon}</span> {item.label}
                </Link>
              );
            })}
          </nav>
          <div style={{ borderTop: "1px solid var(--line)", paddingTop: 16, marginTop: 16 }}>
            {username && <p style={{ fontSize: "0.8rem", color: "var(--ink-soft)", marginBottom: 10 }}>Signed in as <strong>{username}</strong></p>}
            <Link href="/" style={{ fontSize: "0.85rem", color: "var(--ink-soft)", display: "block", marginBottom: 10 }}>← View Site</Link>
            <button onClick={handleLogout} className="btn btn-outline" style={{ width: "100%", padding: "9px", fontSize: "0.85rem" }}>
              Log Out
            </button>
          </div>
        </aside>

        {mobileOpen && (
          <div className="admin-mobile-menu" style={{ background: "var(--cream-card)", borderBottom: "1px solid var(--line)", padding: "10px 16px 18px" }}>
            <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {NAV.map((item) => {
                const active = router.pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "11px 14px",
                      borderRadius: 12,
                      fontSize: "0.92rem",
                      fontWeight: 500,
                      background: active ? "var(--blush-deep)" : "transparent",
                      color: active ? "var(--dusty-rose-deep)" : "var(--ink-soft)",
                    }}
                  >
                    <span>{item.icon}</span> {item.label}
                  </Link>
                );
              })}
            </nav>
            <div style={{ borderTop: "1px solid var(--line)", paddingTop: 14, marginTop: 14 }}>
              {username && <p style={{ fontSize: "0.8rem", color: "var(--ink-soft)", marginBottom: 10 }}>Signed in as <strong>{username}</strong></p>}
              <Link href="/" style={{ fontSize: "0.85rem", color: "var(--ink-soft)", display: "block", marginBottom: 10 }}>← View Site</Link>
              <button onClick={handleLogout} className="btn btn-outline" style={{ width: "100%", padding: "9px", fontSize: "0.85rem" }}>
                Log Out
              </button>
            </div>
          </div>
        )}

        <main className="admin-main" style={{ flex: 1, padding: "32px 40px" }}>{children}</main>
      </div>

      <style jsx>{`
        .admin-mobile-menu {
          display: none;
        }
        @media (max-width: 880px) {
          .admin-shell {
            flex-direction: column;
          }
          .admin-sidebar {
            display: none !important;
          }
          .admin-topbar {
            display: flex !important;
          }
          .admin-mobile-menu {
            display: block;
          }
          .admin-main {
            padding: 24px 18px !important;
          }
        }
      `}</style>
    </>
  );
}
