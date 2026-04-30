import { useState } from "react";

function Review() {
  const [review, setReview] = useState("");
  const [reviews, setReviews] = useState([]);

  const addReview = () => {
    if (review === "") {
      alert("Enter review");
      return;
    }

    setReviews([...reviews, review]);
    setReview("");
  };

  return (
    <div className="container">
      <h2>Customer Reviews</h2>

      <input
        type="text"
        placeholder="Write your review"
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <button onClick={addReview}>Add Review</button>

      <div>
        {reviews.map((r, i) => (
          <p key={i}> {r}</p>
        ))}
      </div>
    </div>
  );
}

export default Review;