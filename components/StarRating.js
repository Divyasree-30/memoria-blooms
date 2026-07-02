export default function StarRating({ rating, size = 16 }) {
  return (
    <span style={{ display: "inline-flex", gap: 2 }} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} width={size} height={size} viewBox="0 0 24 24" fill={n <= rating ? "#d88a8a" : "#ecd9d3"}>
          <path d="M12 .8l3.6 7.3 8 .9-5.9 5.5 1.5 7.9L12 18.6l-7.2 3.8 1.5-7.9L.4 9l8-.9z" />
        </svg>
      ))}
    </span>
  );
}
