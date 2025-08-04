import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Reviews.css';
import { FaInstagram, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const Star = ({ selected = false, onClick, onMouseEnter, onMouseLeave }) => (
  <span
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className={`star ${selected ? 'selected' : ''}`}
  >
    ★
  </span>
);

function Reviews() {
  const [rating, setRating] = useState(0);
  const [tempRating, setTempRating] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [reviews, setReviews] = useState([]);
  const [avg, setAvg] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await axios.get('https://buisneesbackend-api-production-6f60.up.railway.app/api/reviews');
      setReviews(res.data.reviews);
      setAvg(res.data.averageRating);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const submitReview = async () => {
    if (!name || !comment || rating === 0) return alert("Please fill all fields");
    try {
      await axios.post('https://buisneesbackend-api-production-6f60.up.railway.app/api/reviews', { name, rating, comment });
      setRating(0);
      setTempRating(0);
      setComment('');
      setName('');
      fetchReviews();
    } catch (err) {
      console.error('Error submitting review:', err);
    }
  };

  return (
    <>
      <div className="reviews-container">
        <h2 className="title">⭐ Rate Our Service ⭐</h2>

        <div className="review-form">
          <input
            className="input-field"
            placeholder="Your Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <div className="star-row">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                selected={star <= (tempRating || rating)}
                onClick={() => setRating(star)}
                onMouseEnter={() => setTempRating(star)}
                onMouseLeave={() => setTempRating(0)}
              />
            ))}
          </div>

          <textarea
            className="textarea"
            placeholder="Write your review..."
            value={comment}
            onChange={e => setComment(e.target.value)}
          />

          <button className="submit-btn" onClick={submitReview}>Submit Review</button>
        </div>

        <hr className="divider" />

        <h1 className="avg-rating">Average Rating: <span>{avg.toFixed(1)} ★</span></h1>
        <h3 className="section-title">What others say:</h3>

        {loading ? (
          <div className="loader"></div>
        ) : reviews.length === 0 ? (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((r, idx) => (
            <div key={idx} className="review">
              <div className="review-header">
                <span className="review-name">{r.name}</span>
                <span className="review-rating">{r.rating} ★</span>
              </div>
              <div className="review-comment">{r.comment}</div>
            </div>
          ))
        )}
      </div>

      <footer className="review-footer">
        <div className="footer-links">
          <a href="https://www.instagram.com/sri_sai_vignesh_works?utm_source=qr&igsh=ZG55a2IzdGx4bWZm" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          <a href="mailto:srisaivigneshelectricalandplum@gmail.com"><MdEmail /></a>
          <a href="https://wa.me/919364201026" target="_blank" rel="noopener noreferrer"><FaWhatsapp /></a>
          <span><FaPhoneAlt className="me-2" /> +91 9364201026</span>
        </div>
      </footer>
    </>
  );
}

export default Reviews;
