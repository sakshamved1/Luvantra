import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/product/ProductCard';
import ProductFiltersBar from '../components/product/ProductFiltersBar';
import RecentlyViewed from '../components/product/RecentlyViewed';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import Loader from '../components/ui/Loader';
import { ProductCardSkeleton } from '../components/ui/Skeleton';
import { setSearchQuery } from '../features/filters/filtersSlice';
import { fetchProducts } from '../features/products/productsSlice';
import { useProductFilters } from '../hooks';

export default function HomePage() {
  const dispatch = useDispatch();
  const { items, total, limit, loading, loadingMore, error } = useSelector(
    (state) => state.products
  );
  const { filters, updateParams, retryFetch, clearAllFilters } = useProductFilters();

  const visibleProducts = useMemo(() => {
    const min = filters.minPrice !== '' ? Number(filters.minPrice) : null;
    const max = filters.maxPrice !== '' ? Number(filters.maxPrice) : null;
    return items.filter((item) => {
      if (min !== null && item.price < min) return false;
      if (max !== null && item.price > max) return false;
      return true;
    });
  }, [items, filters.minPrice, filters.maxPrice]);

  const handleLoadMore = () => {
    dispatch(
      fetchProducts({
        q: filters.searchQuery,
        category: filters.category,
        sortBy: filters.sortBy,
        order: filters.order,
        limit,
        skip: items.length,
        append: true,
      })
    );
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col items-center">
        <h1 className="mb-3 text-2xl font-medium text-ink">Home</h1>
        <input
          type="search"
          value={filters.searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search a product"
          aria-label="Search a product"
          className="w-full max-w-xs rounded-lg border border-ink px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <ProductFiltersBar
        category={filters.category}
        sortBy={filters.sortBy}
        order={filters.order}
        minPrice={filters.minPrice}
        maxPrice={filters.maxPrice}
        onCategoryChange={(slug) => updateParams({ category: slug, q: '' })}
        onSortChange={(sortBy, order) => updateParams({ sortBy, order })}
        onPriceChange={(patch) => updateParams(patch)}
        onReset={clearAllFilters}
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={retryFetch} />
      ) : visibleProducts.length === 0 ? (
        <EmptyState actionLabel="Clear filters" onAction={clearAllFilters} />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-xs text-ink-muted">
              Showing {visibleProducts.length} of {total} products
            </p>
            {items.length < total && (
              <Button variant="outline" onClick={handleLoadMore} disabled={loadingMore}>
                {loadingMore ? <Loader size="sm" /> : 'Load More'}
              </Button>
            )}
          </div>
        </>
      )}

      <RecentlyViewed />
    </section>
  );
}
