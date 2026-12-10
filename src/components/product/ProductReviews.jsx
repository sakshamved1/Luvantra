import RatingStars from '../ui/RatingStars';

export default function ProductReviews({ reviews = [] }) {
  if (!reviews.length) {
    return (
      <div className="mt-10 border-t border-surface-border pt-8">
        <h2 className="text-lg font-semibold text-ink">Customer Reviews</h2>
        <p className="mt-2 text-sm text-ink-muted">No reviews yet for this product.</p>
      </div>
    );
  }

  return (
    <div className="mt-10 border-t border-surface-border pt-8">
      <h2 className="mb-4 text-lg font-semibold text-ink">
        Customer Reviews ({reviews.length})
      </h2>
      <div className="space-y-4">
        {reviews.map((review, index) => (
          <div
            key={`${review.reviewerEmail || review.reviewerName}-${index}`}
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
    </div>
  );
}
