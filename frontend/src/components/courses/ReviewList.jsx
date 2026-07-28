import React, { useState, useContext } from 'react';
import { Star, MessageSquare, Send } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import API from '../../services/api';

const ReviewList = ({ courseId }) => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([
    {
      _id: 'r1',
      userName: 'Michael Chen',
      rating: 5,
      comment: 'Exceptional course structure! The practical projects helped me land a developer role.',
      createdAt: '2026-06-14'
    },
    {
      _id: 'r2',
      userName: 'Emily Watson',
      rating: 5,
      comment: 'Clear explanations and top quality code demonstrations. Highly recommended!',
      createdAt: '2026-07-02'
    }
  ]);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);

    try {
      await API.post('/reviews', { courseId, rating, comment });
    } catch (err) {
      console.warn('API fallback for review submit');
    }

    const newRev = {
      _id: `r-${Date.now()}`,
      userName: user?.name || 'Student',
      rating,
      comment,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setReviews([newRev, ...reviews]);
    setComment('');
    setSubmitting(false);
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <MessageSquare size={20} color="var(--accent-primary)" /> Learner Reviews ({reviews.length})
      </h3>

      {/* Submit Review Box */}
      {user && (
        <form onSubmit={handleSubmitReview} className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.95rem', marginBottom: '0.6rem' }}>Leave your review</h4>
          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.8rem' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={22}
                fill={star <= rating ? '#fbbf24' : 'none'}
                color={star <= rating ? '#fbbf24' : 'var(--text-muted)'}
                onClick={() => setRating(star)}
                style={{ cursor: 'pointer' }}
              />
            ))}
          </div>

          <textarea
            rows="3"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your feedback about this course..."
            className="form-control"
            style={{ marginBottom: '0.8rem' }}
          />

          <button type="submit" disabled={submitting} className="btn btn-primary btn-sm">
            <Send size={15} /> Submit Review
          </button>
        </form>
      )}

      {/* Review Items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {reviews.map((r) => (
          <div key={r._id} className="glass-card" style={{ padding: '1rem 1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--accent-gradient)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  color: '#fff',
                  fontSize: '0.85rem'
                }}>
                  {r.userName.charAt(0)}
                </div>
                <strong style={{ fontSize: '0.95rem' }}>{r.userName}</strong>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#fbbf24' }}>
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#fbbf24" />
                ))}
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{r.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewList;
