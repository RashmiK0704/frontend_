import React, { useState } from "react";
import axios from "axios";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/subscriptions/add", { email });
      alert("Subscribed successfully!");
      setEmail("");
    } catch (error) {
      alert("Error! This email may already be subscribed.");
      console.log(error);
    }
  };

  return (
    <section className="newsletter-section">
      <h2 className="section-title">Subscribe to Our Newsletter</h2>

      <form className="newsletter-form" onSubmit={handleSubscribe}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" className="newsletter-btn">
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
