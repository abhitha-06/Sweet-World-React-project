
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

import sweetWorldCupcakeLogo from "../assets/Sweet World Cupcake Logo.png";

function Home() {
  return (
    <div className="sweet-home">

      {/* Hero Section */}
      <section className="sweet-hero">
        <div className="hero-text">
          <span className="offer-tag">
            WELCOME TO SWEET WORLD 🍬
          </span>

          <h1>
            Life is Better with
            <span> Something Sweet!</span>
          </h1>

          <p>
            Enjoy delicious cakes, chocolates, traditional sweets
            and desserts. Freshly made with love and happiness.
          </p>

          <Link to="/product" className="shop-btn">
            Explore →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src={sweetWorldCupcakeLogo}
            alt="Sweet World Cupcake Logo"
            className="hero-logo-image"
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Our Sweet Categories</h2>
        <p>Choose your favourite treat!</p>

        <div className="category-container">

          <Link to="/cakes" className="category-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqtFXHwzQWB-N4SEphQN7lm3CTHD2p_nFHAoIDLjVfzQ&s=10"
              alt="Cakes"
            />
            <h3>Cakes</h3>
            <span>Explore Cakes →</span>
          </Link>

          <Link to="/chocolates" className="category-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7JN-K3S4tTjuPMaAuOLkQD7wkaVgzgVmlOzjq6rTf1Q&s=10"
              alt="Chocolates"
            />
            <h3>Chocolates</h3>
            <span>Explore Chocolates →</span>
          </Link>

          <Link to="/doughnuts" className="category-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr-VNN8yR2E7Z4qtJAz24wE81f02j70yam9UU6-VLHsg&s=10"
              alt="Doughnuts"
            />
            <h3>Doughnuts</h3>
            <span>Explore Doughnuts →</span>
          </Link>

          <Link to="/traditional-sweets" className="category-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVDaBT9s0U5118kxu8_JP-ndhnG-qtga33FyBEMMJoqQ&s=10"
              alt="Traditional Sweets"
            />
            <h3>Traditional Sweets</h3>
            <span>Explore Sweets →</span>
          </Link>

          <Link to="/ice-cream" className="category-card">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQZi7Ll8Dk09EcEehaehSF_z8NGhWP7ORQRNk6CGQ-iA&s=10"
              alt="Ice Cream"
            />
            <h3>Ice Cream</h3>
            <span>Explore Ice Cream →</span>
          </Link>

        </div>
      </section>

      {/* Special Offer */}
      <section className="special-offer">
        <div>
          <span>🎉 SPECIAL OFFER 🎉</span>
          <h2>Make Every Celebration Sweeter!</h2>
          <p>Get 20% OFF on your first sweet order.</p>

          <Link to="/product" className="offer-btn">
            Shop Now
          </Link>
        </div>
      </section>

      {/* About Section */}
      <section className="sweet-about">
        <div className="about-icon">🍰</div>

        <div>
          <h2>Made With Love & Happiness</h2>
          <p>
            At Sweet World, we believe every celebration deserves
            something special. From delicious cakes to traditional
            sweets, we bring happiness to every bite.
          </p>

          <Link to="/about" className="about-btn">
            About Us →
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
