
import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Sweet World 🍭</h1>
        <p>Making every moment sweeter!</p>
      </section>

      <section className="about-content">
        <h2>Welcome to Sweet World</h2>
        <p>
          Sweet World is your happy place for delicious sweets,
          cakes, chocolates and desserts. We believe every
          celebration deserves something sweet.
        </p>

        <p>
          Our goal is to serve fresh, tasty and high-quality
          sweets that bring smiles to everyone's faces.
          Whether it is a birthday, festival or a simple
          happy moment, we are here to make it special.
        </p>

        <h2>Why Choose Us?</h2>
        <div className="about-features">
          <div>🍰 Fresh and Tasty Sweets</div>
          <div>🍫 Quality Ingredients</div>
          <div>🎂 Made with Love</div>
          <div>💝 Perfect for Every Celebration</div>
        </div>
      </section>
    </div>
  );
}

export default About;
