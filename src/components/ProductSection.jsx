import React from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductSection() {
  return (
    <section className="products-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE EVERYDAY EDIT / 001</p>
          <h1>Featured <span>products.</span></h1>
          <p className="intro">Everyday tech and accessories for your desk and bag.</p>
        </div>
        <div className="product-count"><strong>0{products.length}</strong><span>CURATED PIECES</span></div>
      </div>

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="empty-state">No products available right now. Please check back soon.</p>
      )}
    </section>
  );
}