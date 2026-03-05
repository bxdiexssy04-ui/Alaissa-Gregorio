import React from 'react';
import Button from '../../components/Button/Button';
import './NewsLetterSection.css'; // Create a CSS file for styling

const NewsLetterSection = () => {
  return (
    <section className="newsletter-section">
      <div className="newsletter-box">
        <h3>Join Our Newsletter</h3>
        <p>Get updates on new arrivals and special offers!</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <Button>Subscribe</Button>
        </div>
      </div>
      <div className="social-media-links">
        {/* Icons for social media like Facebook, Instagram, Twitter */}
        <span>FB</span>
        <span>IG</span>
        <span>TW</span>
      </div>
    </section>
  );
};

export default NewsLetterSection;