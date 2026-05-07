import React from 'react';

const AmenitiesSection = ({ amenities }) => {
  return (
    <div className="amenities-section">
      <h2>Amenities</h2>
      <ul>
        {amenities.map((amenity, index) => (
          <li key={index}>{amenity}</li>
        ))}
      </ul>
    </div>
  );
};

export default AmenitiesSection;