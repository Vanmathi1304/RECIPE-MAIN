import React from "react";

function StarRating({ rating }) {
  if (!rating) return <span>N/A</span>;

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <span style={{ color: "#f5c518", fontSize: "18px" }}>
      {"★".repeat(fullStars)}
      {hasHalfStar && "☆"}
      {"☆".repeat(emptyStars)}
    </span>
  );
}

export default StarRating;