import React from "react";

const reviews = [
  {
    id: 1,
    name: "Shelly Russell",
    text: "Just love my plants - such amazing quality.",
    avatar: "SR",
  },
  {
    id: 2,
    name: "Lula Rolfson",
    text: "Plants arrived healthy and well packed.",
    avatar: "LR",
  },
  {
    id: 3,
    name: "Carol Huels",
    text: "Excellent service and lovely plants.",
    avatar: "CH",
  },
];

const ReviewCard = ({ r }) => (
  <div className="review-card">
    <div className="review-avatar">{r.avatar}</div>
    <div className="review-body">
      <strong>{r.name}</strong>
      <p>{r.text}</p>
    </div>
  </div>
);

const Reviews = () => {
  return (
    <div className="reviews-grid">
      {reviews.map((r) => (
        <ReviewCard key={r.id} r={r} />
      ))}
    </div>
  );
};

export default Reviews;
