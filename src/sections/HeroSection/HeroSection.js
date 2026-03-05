// src/sections/HeroSection/HeroSection.js
import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-text">
        <p className="hero-tagline">NEW TREND</p>
        <h1 className="hero-title">Discover the Latest Styles</h1>
        <button className="hero-cta">Shop Now</button>
      </div>
    </section>
  );
};

export default HeroSection;