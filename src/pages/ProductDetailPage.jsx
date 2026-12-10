import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, Minus, Plus } from 'lucide-react';
import ProductGallery from '../components/product/ProductGallery';
import ProductReviews from '../components/product/ProductReviews';
import RecentlyViewed from '../components/product/RecentlyViewed';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ErrorState from '../components/ui/ErrorState';
import RatingStars from '../components/ui/RatingStars';
import Skeleton from '../components/ui/Skeleton';
import { addToCart } from '../features/cart/cartSlice';
import {
  clearSelectedProduct,
  fetchProductById,
} from '../features/products/productsSlice';
import { addToast } from '../features/toast/toastSlice';
import {
  selectIsWishlisted,
  toggleWishlist,
} from '../features/wishlist/wishlistSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { recordRecentlyViewed } from '../utils/recentlyViewedStorage';

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedProduct: product, detailLoading, detailError } = useSelector(
    (state) => state.products
  );
  const isWishlisted = useSelector(selectIsWishlisted(Number(id)));
  const [qtyState, setQtyState] = useState({ id, value: 1 });
  const [addedFeedback, setAddedFeedback] = useState(false);
  const quantity = qtyState.id === id ? qtyState.value : 1;
  const setQuantity = (updater) =>
    setQtyState((prev) => {
      const current = prev.id === id ? prev.value : 1;
      return {
        id,
        value: typeof updater === 'function' ? updater(current) : updater,
      };
    });

  useEffect(() => {
    dispatch(fetchProductById(id));
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  useEffect(() => {
    // Track product view for the Recently Viewed section once details load
    if (product?.id) {
      recordRecentlyViewed(product);
    }
  }, [product]);

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart({ product, quantity }));
    dispatch(addToast({ message: `Added ${quantity}x "${product.title}" to cart`, type: 'success' }));
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  if (detailLoading) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 rounded-lg border border-surface-border bg-white p-6 md:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </section>
    );
  }

  if (detailError) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <ErrorState
          message={detailError}
          onRetry={() => dispatch(fetchProductById(id))}
        />
      </section>
    );
  }

  if (!product) return null;

  const discount = Number(product.discountPercentage || 0);
  const originalPrice =
    discount > 0 ? product.price / (1 - discount / 100) : product.price;
  const inStock = (product.stock ?? 0) > 0;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="grid gap-8 rounded-lg border border-surface-border bg-white p-6 shadow-card md:grid-cols-2">
        <ProductGallery
          key={product.id}
          images={product.images}
          thumbnail={product.thumbnail}
          title={product.title}
        />

        <div className="flex flex-col justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge>{product.category}</Badge>
              {product.brand && (
                <span className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {product.brand}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-semibold text-ink">{product.title}</h1>
            <div className="mt-2 flex items-center gap-3">
              <RatingStars rating={product.rating} />
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                }`}
              >
                {product.availabilityStatus || (inStock ? `In Stock (${product.stock})` : 'Out of Stock')}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl font-bold text-ink">
                {formatCurrency(product.price)}
              </span>
              {discount >= 1 && (
                <>
                  <span className="text-sm text-ink-muted line-through">
                    {formatCurrency(originalPrice)}
                  </span>
                  <span className="rounded bg-red-50 px-1.5 py-0.5 text-xs font-semibold text-red-600">
                    -{Math.round(discount)}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {product.description}
            </p>

            {product.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-surface-muted px-2 py-0.5 text-xs text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex items-center rounded-md border border-surface-border">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-ink hover:bg-surface-muted"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                className="p-2 text-ink hover:bg-surface-muted"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button fullWidth disabled={!inStock} onClick={handleAddToCart} className="gap-2">
              {addedFeedback ? <><Check className="h-4 w-4" /> Added!</> : 'Add to Cart'}
            </Button>
            <Button
              variant="outline"
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={isWishlisted}
              onClick={() => {
                dispatch(toggleWishlist(product));
                dispatch(
                  addToast({
                    message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
                    type: 'info',
                  })
                );
              }}
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? 'fill-red-500 text-red-500' : 'text-ink-muted'
                }`}
              />
            </Button>
          </div>
        </div>
      </div>

      <ProductReviews key={product.id} productId={product.id} reviews={product.reviews} />
      <RecentlyViewed excludeId={product.id} />
    </section>
  );
}
