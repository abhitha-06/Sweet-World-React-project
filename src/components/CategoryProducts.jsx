
import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import products from "../data/products";
import categories from "../data/categories";
import "./CategoryProducts.css";

function CategoryProducts() {
  const { categorySlug } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Find selected category
  const selectedCategory = categories.find(
    (category) =>
      category.slug.toLowerCase() === categorySlug?.toLowerCase()
  );

  if (!selectedCategory) {
    return (
      <div className="category-not-found">
        <h1>Category Not Found!</h1>
        <Link to="/product">Go Back to Categories</Link>
      </div>
    );
  }

  // Filter products by category
  const filteredProducts = products.filter(
    (product) =>
      product.category.trim().toLowerCase() ===
      selectedCategory.name.trim().toLowerCase()
  );

  // Add product to cart
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");

    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    // Check whether product is already in cart
    if (existingProduct) {
      alert("This item is already in your cart! 🛒");
      return;
    }

    // Add new product
    const updatedCart = [
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image,
        description: product.description,
        quantity: 1,
      },
    ];

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Update Navbar cart count
    window.dispatchEvent(new Event("cartUpdated"));

    alert(`${product.name} added to your cart successfully! ❤️`);
  };

  return (
    <div className="category-products-page">

      {/* Category Heading */}
      <section className="category-products-heading">
        <h1>
          {selectedCategory.emoji} {selectedCategory.name}
        </h1>

        <p>{selectedCategory.description}</p>

        <h3>{filteredProducts.length} Products Available</h3>

        <Link to="/product" className="back-link">
          ← Back to Categories
        </Link>
      </section>

      {/* Products Grid */}
      <div className="category-products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="category-product-card" key={product.id}>

              <img
                src={product.image}
                alt={product.name}
                className="category-product-image"
                onClick={() => setSelectedProduct(product)}
                title="Click to view full image"
              />

              <div className="category-product-info">
                <h2>{product.name}</h2>

                <p>{product.description}</p>

                <button onClick={() => addToCart(product)}>
                  Order Now
                </button>
              </div>

            </div>
          ))
        ) : (
          <p>No products available in this category.</p>
        )}
      </div>

      {/* Product Image Preview */}
      {selectedProduct && (
        <div
          className="product-image-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-image-preview"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="product-preview-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <h2>{selectedProduct.name}</h2>

            <h3>₹{selectedProduct.price}</h3>
          </div>
        </div>
      )}

    </div>
  );
}

export default CategoryProducts;
