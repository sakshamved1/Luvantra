import { useSelector } from 'react-redux';
import Button from '../ui/Button';
import Skeleton from '../ui/Skeleton';

export default function ProductFiltersBar({
  category,
  sortBy,
  order,
  minPrice,
  maxPrice,
  onCategoryChange,
  onSortChange,
  onPriceChange,
  onReset,
}) {
  const { categories, categoriesLoading } = useSelector((state) => state.products);

  const sortValue = sortBy ? `${sortBy}:${order}` : '';
  const hasActiveFilters =
    category !== 'all' || sortBy !== '' || minPrice !== '' || maxPrice !== '';

  return (
    <div className="mb-6 space-y-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          className={`shrink-0 rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
            category === 'all'
              ? 'border-ink bg-ink text-white'
              : 'border-surface-border bg-white text-ink-muted hover:text-ink'
          }`}
        >
          All
        </button>
        {categoriesLoading
          ? Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton key={idx} className="h-7 w-20 shrink-0 rounded-full" />
            ))
          : categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onCategoryChange(cat.slug)}
                className={`shrink-0 rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                  category === cat.slug
                    ? 'border-ink bg-ink text-white'
                    : 'border-surface-border bg-white text-ink-muted hover:text-ink'
                }`}
              >
                {cat.name}
              </button>
            ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-surface-border bg-surface-muted/50 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-ink-muted">Price:</span>
          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => onPriceChange({ minPrice: e.target.value })}
            placeholder="Min $"
            aria-label="Minimum price"
            className="w-20 rounded-md border border-surface-border bg-white px-2.5 py-1 text-xs text-ink focus:border-primary focus:outline-none"
          />
          <span className="text-xs text-ink-muted">–</span>
          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => onPriceChange({ maxPrice: e.target.value })}
            placeholder="Max $"
            aria-label="Maximum price"
            className="w-20 rounded-md border border-surface-border bg-white px-2.5 py-1 text-xs text-ink focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs font-medium text-ink-muted">
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortValue}
            onChange={(e) => {
              const [nextSort = '', nextOrder = 'asc'] = e.target.value.split(':');
              onSortChange(nextSort, nextOrder);
            }}
            className="rounded-md border border-surface-border bg-white px-2.5 py-1 text-xs text-ink focus:border-primary focus:outline-none"
          >
            <option value="">Default</option>
            <option value="price:asc">Price: Low to High</option>
            <option value="price:desc">Price: High to Low</option>
            <option value="rating:desc">Top Rated</option>
          </select>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onReset} className="text-xs">
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
