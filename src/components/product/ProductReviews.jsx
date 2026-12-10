import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Star } from 'lucide-react';
import { addToast } from '../../features/toast/toastSlice';
import { addLocalReview, getLocalReviews } from '../../utils/reviewsStorage';
import Button from '../ui/Button';
import Input from '../ui/Input';
import RatingStars from '../ui/RatingStars';

export default function ProductReviews({ productId, reviews = [] }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [localReviews, setLocalReviews] = useState(() =>
    getLocalReviews(productId)
  );
  const [name, setName] = useState(user?.displayName || '');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  // Show user-submitted local reviews first, followed by DummyJSON API reviews
  const allReviews = [...localReviews, ...reviews];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) {
      setError('Please enter your name and review comment.');
      return;
    }
    const updated = addLocalReview(productId, {
      reviewerName: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString(),
    });
    setLocalReviews(updated);
    setComment('');
    setRating(5);
    setError('');
    dispatch(addToast({ message: 'Review submitted!', type: 'success' }));
  };

  return (
    <div className="mt-10 border-t border-surface-border pt-8">
      <h2 className="mb-4 text-lg font-semibold text-ink">
        Customer Reviews ({allReviews.length})
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-6 space-y-3 rounded-lg border border-surface-border bg-surface-muted/40 p-4"
      >
        <p className="text-sm font-medium text-ink">Write a Review</p>
        {error && <p className="text-xs text-red-600">{error}</p>}
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            id="review-name"
            placeholder="Your name"
            aria-label="Reviewer name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-ink-muted">Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`Rate ${star} stars`}
                onClick={() => setRating(star)}
                className="p-0.5"
              >
                <Star
                  className={`h-5 w-5 ${
                    star <= rating
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-gray-200 text-gray-200'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
        <textarea
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts about this product..."
          aria-label="Review comment"
          className="w-full rounded-md border border-surface-border bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <Button type="submit" size="sm">
          Submit Review
        </Button>
      </form>

      {allReviews.length === 0 ? (
        <p className="text-sm text-ink-muted">No reviews yet for this product.</p>
      ) : (
        <div className="space-y-4">
          {allReviews.map((review, index) => (
            <div
              key={`${review.reviewerName}-${index}`}
              className="rounded-lg border border-surface-border bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-ink">{review.reviewerName}</p>
                <span className="text-xs text-ink-muted">
                  {review.date ? new Date(review.date).toLocaleDateString() : ''}
                </span>
              </div>
              <div className="mt-1">
                <RatingStars rating={review.rating} showValue={false} />
              </div>
              <p className="mt-2 text-sm text-ink-muted">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
