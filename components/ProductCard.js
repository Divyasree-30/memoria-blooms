import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const image = product.images?.[0] || "/images/logo.jpeg";

  return (
    <div className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <Link href={`/products/${product._id}`}>
        <div
  style={{
    aspectRatio: "4 / 5",
    overflow: "hidden",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  <img
    src={image}
    alt={product.name}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "contain"
    }}
  />
</div>
      </Link>
      <div style={{ padding: "18px 18px 20px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <span className="eyebrow">{product.category}</span>
        <Link href={`/products/${product._id}`}>
          <h3 className="serif" style={{ fontSize: "1.2rem", margin: 0 }}>
            {product.name}
          </h3>
        </Link>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            {product.compareAtPrice ? <span className="price-strike">₹{product.compareAtPrice}</span> : null}
            <span className="price">₹{product.price}</span>
          </div>
          <button
            className="btn btn-outline"
            style={{ padding: "9px 16px", fontSize: "0.85rem" }}
            onClick={() => addToCart(product, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
