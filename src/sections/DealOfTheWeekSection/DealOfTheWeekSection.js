import React from 'react';
import Button from '../../components/Button/Button';
import './DealOfTheWeekSection.css'; // Create a CSS file for styling

const DealOfTheWeekSection = () => {
  return (
    <section className="deal-of-the-week-section">
      <div className="deal-content">
        <h2 className="deal-title">DEAL OF THE WEEK</h2>
        <p className="deal-description">
          Grab this amazing offer before it's gone! Limited time only.
        </p>
        <Button>Shop Deal</Button>
      </div>
      <div className="deal-image-placeholder">
        {/* Image of the deal */}
      </div>
    </section>
  );
};

export default DealOfTheWeekSection;