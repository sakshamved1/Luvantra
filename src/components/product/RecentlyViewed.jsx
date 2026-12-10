import ProductCard from './ProductCard';
import { getRecentlyViewed } from '../../utils/recentlyViewedStorage';

export default function RecentlyViewed({ excludeId }) {
  const items = getRecentlyViewed().filter(
    (item) => String(item.id) !== String(excludeId)
  );

  if (items.length === 0) return null;

  return (
    <section className="mt-12 border-t border-surface-border pt-8">
      <h2 className="mb-4 text-lg font-semibold text-ink">Recently Viewed</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
