import { Star } from 'lucide-react';

export default function RatingStars({ rating = 0, showValue = true }) {
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((index) => {
          const filled = index <= Math.floor(rounded);
          return (
            <Star
              key={index}
              className={`h-4 w-4 ${
                filled
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-gray-200 text-gray-200'
              }`}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-medium text-ink-muted">
          ({Number(rating).toFixed(1)})
        </span>
      )}
    </div>
  );
}
