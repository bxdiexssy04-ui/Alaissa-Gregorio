import React from 'react';
import './Header.css'; // Create a CSS file for styling

const Header = () => {
  return (
    <header className="main-header">
      <nav className="navbar">
        <div className="logo">Dealight</div>
        <ul className="nav-links">
          <li><a href="#home">HOME</a></li>
          <li><a href="#shop">SHOP</a></li>
          <li><a href="#blog">BLOG</a></li>
          <li><a href="#pages">PAGES</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
        <div className="nav-icons">
          <span>🔍</span> {/* Search icon */}
          <span>❤️</span> {/* Wishlist icon */}
          <span>🛒</span> {/* Cart icon */}
        </div>
      </nav>
    </header>
  );
};

export default Header;