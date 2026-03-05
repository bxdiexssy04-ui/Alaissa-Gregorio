import React from 'react';
import Button from '../../components/Button/Button';
import './CollectionsSection.css'; // Create a CSS file for styling

const CollectionsSection = () => {
  return (
    <section className="collections-section">
      <div className="collection-item large">
        {/* Image placeholder */}
        <div className="collection-overlay">
          <h3>COQUETTE TOPS COLLECTION</h3>
          <Button variant="secondary">Shop Now</Button>
        </div>
      </div>
      <div className="collection-group">
        <div className="collection-item small">
          {/* Image placeholder */}
          <div className="collection-overlay">
            <h3>Y2K TOPS COLLECTION</h3>
            <Button variant="secondary">Shop Now</Button>
          </div>
        </div>
        <div className="collection-item small">
          {/* Image placeholder */}
          <div className="collection-overlay">
            <h3>ACUBI TOPS COLLECTION</h3>
            <Button variant="secondary">Shop Now</Button>
          </div>
        </div>
        <div className="collection-item small gift-card">
          {/* Image placeholder */}
          <div className="collection-overlay">
            <h3>GIFT CARDS</h3>
            <Button variant="secondary">Shop Now</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;