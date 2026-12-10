import { Link } from 'react-router-dom';
import { Search, ShoppingCart } from 'lucide-react';

export default function MobileMenu({
  searchInput,
  onSearchChange,
  categories,
  activeCategory,
  onSelectCategory,
  cartCount,
  onClose,
}) {
  return (
    <div className="border-t border-surface-border bg-white px-4 py-4 shadow-sm lg:hidden">
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
        <input
          type="search"
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search products..."
          aria-label="Mobile search"
          className="w-full rounded-md border border-surface-border bg-surface-muted py-2 pl-9 pr-3 text-sm text-ink focus:border-primary focus:bg-white focus:outline-none"
        />
      </div>

      <div className="flex max-h-56 flex-col gap-2.5 overflow-y-auto">
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className={`text-left text-sm ${
            activeCategory === 'all'
              ? 'font-medium text-ink underline underline-offset-4'
              : 'text-ink-muted'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className={`text-left text-sm ${
              activeCategory === cat.slug
                ? 'font-medium text-ink underline underline-offset-4'
                : 'text-ink-muted'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 border-t border-surface-border pt-4 text-sm">
        <Link to="/orders" onClick={onClose} className="text-ink hover:underline">
          My Orders
        </Link>
        <Link to="/login" onClick={onClose} className="text-ink hover:underline">
          Login
        </Link>
        <Link
          to="/cart"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 font-medium text-ink"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>({cartCount})</span>
        </Link>
      </div>
    </div>
  );
}
