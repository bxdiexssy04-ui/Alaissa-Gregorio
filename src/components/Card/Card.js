import React from 'react';
import './Card.css'; // Create a CSS file for styling

const Card = ({ children, className }) => {
  return (
    <div className={`card ${className}`}>
      {children}
    </div>
  );
};

export default Card;