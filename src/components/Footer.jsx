import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <h2 className="footer-logo"> Real Trust</h2>

        <p className="footer-text">
          © {new Date().getFullYear()} Real Trust – All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;

