
import React from "react";
import { useParams, Link } from "react-router-dom";

import products from "../data/products";

import "./ProductDetails.css";

function ProductDetails() {
  const { productId } = useParams();

  const product = products.find(
    (item) => item.id === Number(productId)
  );

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product Not Found!</h1>
        <Link to="/product">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details-page">

      <div className="product-details-card">

        <img
          src={product.image}
          alt={product.name}
        />

        <div className="product-details-info">
          <h1>{product.name}</h1>

          <p className="product-category">
            Category: {product.category}
          </p>

          <p>{product.description}</p>

          <h2>₹{product.price}</h2>

          <button
            onClick={() =>
              alert("Order functionality will be added later!")
            }
          >
            Order Now 🛒
          </button>

          <br />

          <Link to={`/${product.category === "Ice Cream" ? "ice-cream" :
            product.category === "Traditional Sweets" ? "traditional-sweets" :
            product.category.toLowerCase()}`}>
            ← Back to Category
          </Link>
        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
