import React from "react";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>
      <p className="desc">{product.description.slice(0, 60)}...</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;