import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { addToCart } from '../../features/cart/cartSlice';
import Badge from '../ui/Badge';
import RatingStars from '../ui/RatingStars';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const {
    id,
    title,
    price,
    discountPercentage,
    rating,
    brand,
    category,
    thumbnail,
  } = product;

  const handleQuickAdd = (e) => {
    // Prevent card <Link> navigation when clicking the quick-add button
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ product, quantity: 1 }));
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  const hasDiscount = Number(discountPercentage) >= 1;

  return (
    <Link
      to={`/product/${id}`}
      className="group flex flex-col rounded-lg border border-gray-100 bg-white p-3 shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-md bg-white">
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-105"
        />
        {hasDiscount && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-red-500 px-2 py-0.5 text-[11px] font-semibold text-white">
            -{Math.round(discountPercentage)}%
          </span>
        )}
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${title} to cart`}
          className={`absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border shadow-sm transition-colors ${
            added
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-gray-100 bg-white text-ink hover:bg-surface-muted'
          }`}
        >
          {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
        {category && (
          <div className="absolute bottom-1.5 left-1.5">
            <Badge>{category}</Badge>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col justify-between">
        <div>
          {brand && (
            <p className="truncate text-[11px] font-medium uppercase tracking-wide text-ink-muted">
              {brand}
            </p>
          )}
          <h3 className="truncate text-sm font-normal text-ink" title={title}>
            {title}
          </h3>
          {rating !== undefined && (
            <div className="mt-1">
              <RatingStars rating={rating} />
            </div>
          )}
        </div>
        <p className="mt-2 text-base font-bold text-ink">
          {formatCurrency(price)}
        </p>
      </div>
    </Link>
  );
}
