import { useState } from 'react';
import { Star, Send } from 'lucide-react';
import api from '../../api/axios.js';
import { useToast } from '../../context/ToastContext.jsx';

const FeedbackForm = ({ complaintId, onSubmitted }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      showToast('Please select a star rating before submitting.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/feedback', { complaintId, rating, comment });
      showToast('Thank you for your feedback!', 'success');
      onSubmitted?.();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to submit feedback.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-signal-200 bg-signal-50 p-5">
      <h3 className="text-sm font-semibold text-civic-900">How was your experience?</h3>
      <p className="mt-1 text-xs text-civic-500">Your complaint has been resolved. Please rate our service.</p>

      <div className="mt-4 flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            aria-label={`Rate ${star} stars`}
            className="text-amber-400"
          >
            <Star size={26} fill={(hover || rating) >= star ? 'currentColor' : 'none'} strokeWidth={1.5} />
          </button>
        ))}
      </div>

      <textarea
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Tell us more about your experience (optional)"
        className="input-field mt-3 resize-none"
      />

      <button type="submit" disabled={submitting} className="btn-accent mt-3">
        {submitting ? 'Submitting...' : 'Submit Feedback'} <Send size={14} />
      </button>
    </form>
  );
};

export default FeedbackForm;
