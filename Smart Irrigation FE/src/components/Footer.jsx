import React from "react";
import { Link } from "react-router-dom";
import "./css/Footer.css"; // Import CSS for Footer
 
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* 🌱 Logo & Tagline */}
        <div className="footer-logo">
          <h2>🌿 Smart Irrigation</h2>
          <p>Efficient Water Management, Anytime, Anywhere.</p>
        </div>
 
        {/* 🔗 Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>
 
        {/* 📱 Contact & Social Media */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@smartirrigation.com</p>
          <p>Phone: +1 234 567 890</p>
          <div className="footer-socials">
  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
<a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </div>
 
      {/* 🚀 Copyright Section */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Smart Irrigation. All rights reserved.</p>
      </div>
    </footer>
  );
};
 
export default Footer;