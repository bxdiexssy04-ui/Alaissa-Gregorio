import React from 'react';
import './Button.css'; // Create a CSS file for styling

const Button = ({ children, onClick, variant = 'primary' }) => {
  return (
    <button className={`button ${variant}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;