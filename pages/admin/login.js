import { useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed.");
      const next = router.query.next || "/admin";
      router.push(next);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Head>
        <title>Admin Login | Memoria Blooms</title>
      </Head>
      <div
        style={{
          minHeight: "100vh",
          background: "var(--blush)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <div className="card" style={{ padding: 40, maxWidth: 400, width: "100%" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <img
              src="/images/logo.jpeg"
              alt="Memoria Blooms"
              style={{ height: 64, width: 64, borderRadius: "50%", objectFit: "cover", margin: "0 auto 14px" }}
            />
            <h1 className="serif" style={{ fontSize: "1.6rem", margin: 0 }}>Admin Login</h1>
            <p style={{ color: "var(--ink-soft)", fontSize: "0.85rem", marginTop: 6 }}>Staff access only</p>
          </div>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label className="field-label">Username</label>
              <input className="input" value={username} onChange={(e) => setUsername(e.target.value)} autoFocus />
            </div>
            <div>
              <label className="field-label">Password</label>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && (
              <p style={{ fontSize: "0.85rem", padding: "10px 14px", borderRadius: 10, background: "#fbeaea", color: "#a14b4b" }}>
                {error}
              </p>
            )}
            <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: "100%" }}>
              {submitting ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
