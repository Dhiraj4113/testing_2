import React from 'react';

const BookingSummary = ({ booking }) => {
  return (
    <div className="booking-summary">
      <h2>Booking Summary</h2>
      <p>Hotel: {booking.hotelName}</p>
      <p>Room: {booking.roomType}</p>
      <p>Guests: {booking.guests}</p>
      <p>Price: ${booking.price}</p>
    </div>
  );
};

export default BookingSummary;