
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import products from "../data/products";
import "./Navbar.css";

function Navbar() {
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  // Apply transparent navbar only on the homepage
  const isHomePage = location.pathname === "/";

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  useEffect(() => {
    const updateCartCount = () => {
      const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");

      const total = savedCart.reduce(
        (sum, item) => sum + (item.quantity || 1),
        0
      );

      setCartCount(total);
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const openProduct = (productId) => {
    navigate(`/product/${productId}`);
    setSearch("");
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (filteredProducts.length > 0) {
      openProduct(filteredProducts[0].id);
    }
  };

  return (
    <nav className={`navbar ${isHomePage ? "navbar-home" : ""}`}>
      <Link to="/" className="navbar-logo">
        🍬 Sweet World
      </Link>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/product">Products</Link></li>
      </ul>

      <div className="navbar-search">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search your favourite sweets..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button type="submit" aria-label="Search">
            🔍
          </button>
        </form>

        {search.trim() !== "" && (
          <div className="navbar-search-results">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="navbar-search-item"
                  onClick={() => openProduct(product.id)}
                >
                  <img src={product.image} alt={product.name} />
                  <span>{product.name}</span>
                  <strong>₹{product.price}</strong>
                </div>
              ))
            ) : (
              <p>No sweets found!</p>
            )}
          </div>
        )}
      </div>

      <Link to="/cart" className="navbar-cart">
        🛒 
      </Link>
    </nav>
  );
}

export default Navbar;
