import React from 'react';

const Reviews = ({ reviews }) => {
  return (
    <div className="reviews">
      <h2>Reviews</h2>
      <ul>
        {reviews.map((review, index) => (
          <li key={index}>
            <p>{review.comment}</p>
            <small>Rating: {review.rating}/5</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Reviews;