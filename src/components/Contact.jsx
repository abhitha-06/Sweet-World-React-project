
import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Contact Us 💌</h1>
        <p>We would love to hear from you!</p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>📍 Hyderabad, Telangana</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 sweetworld@gmail.com</p>
        </div>

        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message" rows="5" required />
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      <section className="contact-thanks">
        <h2>Thank You for Visiting Sweet World! 🍬</h2>
        <p>Stay sweet and visit us again!</p>
      </section>
    </div>
  );
}

export default Contact;
