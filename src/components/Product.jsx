
import React from "react";
import { Link } from "react-router-dom";

import categories from "../data/categories";

import "./Product.css";

function Products() {
  return (
    <div className="product-page">

      <section className="product-heading">
        <h1>Our Sweet Categories 🍰</h1>
        <p>Choose your favourite sweets!</p>
      </section>

      {/* Categories */}
      <div className="category-grid">

        {categories.map((category) => (
          <Link
            to={`/${category.slug}`}
            className="product-category-card"
            key={category.id}
          >
            <span className="category-emoji">
              {category.emoji}
            </span>

            <h2>{category.name}</h2>

            <p>{category.description}</p>

            <span className="view-category">
              View Products →
            </span>
          </Link>
        ))}

      </div>

    </div>
  );
}

export default Products;
