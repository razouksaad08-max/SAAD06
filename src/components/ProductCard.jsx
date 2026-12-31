import React from "react";
export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className={`product-visual ${product.color}`}>
        <img src={product.image} alt={product.name} />
        {product.onSale && <span className="badge sale">SALE</span>}
        {!product.inStock && <span className="badge stock-badge">OUT OF STOCK</span>}
      </div>
      <div className="product-info">
        <span className="category">{product.category}</span>
        <h2>{product.name}</h2>
        <div className="product-bottom">
          <p className="price">{product.price} <span>MAD</span></p>
          <span className={`availability ${product.inStock ? "available" : "unavailable"}`}>
            {product.inStock ? "In stock" : "Currently unavailable"}
          </span>
        </div>
      </div>
    </article>
  );
}