export default function OfferCard({ offer }) {
  const expired = offer.validTill && new Date(offer.validTill) < new Date();

  return (
    <div className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ aspectRatio: "4 / 5", overflow: "hidden", background: "var(--blush-deep)", position: "relative" }}>
        <img
          src={offer.image || "/images/logo.jpeg"}
          alt={offer.title}
          style={{ width: "100%", height: "100%", objectFit: offer.image ? "cover" : "contain", padding: offer.image ? 0 : 36 }}
        />
        {offer.highlight && (
          <span
            className="badge badge-pink"
            style={{ position: "absolute", top: 14, left: 14, background: "var(--dusty-rose)", color: "#fff" }}
          >
            {offer.highlight}
          </span>
        )}
      </div>
      <div style={{ padding: "20px 20px 22px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <h3 className="serif" style={{ fontSize: "1.25rem", margin: 0 }}>{offer.title}</h3>
        {offer.description && (
          <p style={{ color: "var(--ink-soft)", fontSize: "0.92rem", lineHeight: 1.6, margin: 0 }}>{offer.description}</p>
        )}
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10 }}>
          <div>
            {offer.originalPrice ? <span className="price-strike">₹{offer.originalPrice}</span> : null}
            {offer.offerPrice ? <span className="price">₹{offer.offerPrice}</span> : null}
          </div>
          {offer.validTill && (
            <span style={{ fontSize: "0.78rem", color: expired ? "#a14b4b" : "var(--ink-soft)" }}>
              {expired ? "Offer ended" : `Till ${new Date(offer.validTill).toLocaleDateString()}`}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
