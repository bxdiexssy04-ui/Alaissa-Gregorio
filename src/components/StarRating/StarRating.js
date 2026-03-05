import React from 'react';
import './StarRating.css'; // Create a CSS file for styling

const StarRating = ({ rating, numReviews }) => {
  // Generate stars based on the rating
  // For example, display 5 stars, with some filled based on 'rating'
  return (
    <div className="star-rating">
      {/* Example: */}
      {'⭐'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
      {numReviews && <span className="reviews-count"> ({numReviews} reviews)</span>}
    </div>
  );
};

export default StarRating;