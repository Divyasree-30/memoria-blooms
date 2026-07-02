import Link from "next/link";
import Layout from "../components/Layout";

export default function NotFound() {
  return (
    <Layout title="Page Not Found">
      <div className="container" style={{ padding: "100px 24px", textAlign: "center" }}>
        <h1 className="serif" style={{ fontSize: "2.4rem", marginBottom: 12 }}>🌸 Page Not Found</h1>
        <p style={{ color: "var(--ink-soft)", marginBottom: 28 }}>
          We couldn't find the page you were looking for.
        </p>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </Layout>
  );
}
