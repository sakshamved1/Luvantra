import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/ui/Button';
import { clearWishlist, selectWishlistItems } from '../features/wishlist/wishlistSlice';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-medium text-ink">
          My Wishlist ({items.length})
        </h1>
        {items.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch(clearWishlist())}
            className="text-red-600 hover:bg-red-50"
          >
            Clear Wishlist
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-surface-border bg-white p-12 text-center shadow-sm">
          <Heart className="mb-4 h-12 w-12 text-ink-muted" strokeWidth={1.5} />
          <p className="text-base font-medium text-ink">Your wishlist is empty</p>
          <p className="mt-1 text-sm text-ink-muted">
            Tap the heart icon on any product to save it for later.
          </p>
          <Link to="/" className="mt-6">
            <Button>Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
