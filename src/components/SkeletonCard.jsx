import React from "react";

function SkeletonCard() {
  return (
    <div className="card skeleton">
      <div className="image-placeholder shimmer"></div>
      <div className="text-placeholder shimmer"></div>
      <div className="text-placeholder short shimmer"></div>
    </div>
  );
}

export default SkeletonCard;