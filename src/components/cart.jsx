
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  });

  const [selectedProduct, setSelectedProduct] = useState(null);

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    updateCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    updateCart(updatedCart);
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <h1>🛒 My Shopping Cart</h1>
        <p>Your favourite sweets are waiting for you!</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty 🍰</h2>
          <p>Looks like you haven't added any sweets yet.</p>
          <Link to="/product" className="shop-button">
            Explore Sweets
          </Link>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div
                  className="cart-image-box clickable-image"
                  onClick={() => setSelectedProduct(item)}
                  title="Click to view product"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProduct(item);
                    }
                  }}
                >
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-details">
                  <h2>{item.name}</h2>
                  <p>₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-right">
                  <strong>₹{item.price * item.quantity}</strong>

                  <button
                    className="remove-button"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-row total-row">
              <span>Total Amount</span>
              <strong>₹{totalPrice}</strong>
            </div>

            <button
              className="checkout-button"
              onClick={() =>
                alert("Checkout will be added in the next step!")
              }
            >
              Proceed to Checkout
            </button>

            <Link to="/product" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      )}

      {selectedProduct && (
        <div
          className="product-preview-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-preview"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="preview-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <h2>{selectedProduct.name}</h2>
            <p>₹{selectedProduct.price}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
