import React from 'react';

const HotelCard = ({ hotel }) => {
  return (
    <div className="hotel-card">
      <img src={hotel.image} alt={hotel.name} />
      <h3>{hotel.name}</h3>
      <p>{hotel.location}</p>
      <p>Rating: {hotel.rating}</p>
      <button>View Details</button>
    </div>
  );
};

export default HotelCard;