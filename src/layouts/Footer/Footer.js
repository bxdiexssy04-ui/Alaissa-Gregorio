import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        {/* Placeholder for footer content based on your wireframe's folder 5 bottom part */}
        {/* E.g., Contact info, quick links, social media icons */}
        <div className="footer-column">
          <h4>About Us</h4>
          <ul>
            <li>Our Story</li>
            <li>Careers</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Customer Service</h4>
          <ul>
            <li>Contact Us</li>
            <li>Shipping</li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Follow Us</h4>
          {/* Social media icons */}
        </div>
        <div className="footer-column">
          <h4>Newsletter</h4>
          {/* Email input for newsletter */}
        </div>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Dealight. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;