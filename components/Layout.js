import Head from "next/head";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children, title, description }) {
  const pageTitle = title ? `${title} | Memoria Blooms` : "Memoria Blooms — Where Memories Blossom";
  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={description || "Handcrafted artificial flower bouquets that never wilt. Shop bouquets, boxed arrangements and gifts at Memoria Blooms."}
        />
        <link rel="icon" href="/images/logo.jpeg" />
      </Head>
      <Header />
      <main style={{ minHeight: "60vh" }}>{children}</main>
      <Footer />
    </>
  );
}
