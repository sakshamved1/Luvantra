import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronDown, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { fetchCategories } from '../../features/products/productsSlice';
import { useDebounce } from '../../hooks/useDebounce';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');
  const debouncedSearch = useDebounce(searchInput, 400);

  const { categories, categoriesLoading } = useSelector((state) => state.products);
  const activeCategory = searchParams.get('category') || 'all';
  const cartCount = useSelector((state) => state.cart.totalQuantity);

  useEffect(() => {
    if (categories.length === 0 && !categoriesLoading) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length, categoriesLoading]);

  useEffect(() => {
    setSearchInput(searchParams.get('q') || '');
  }, [searchParams]);

  useEffect(() => {
    const currentQ = searchParams.get('q') || '';
    if (debouncedSearch === currentQ) return;
    const next = new URLSearchParams(location.pathname === '/' ? searchParams : '');
    if (debouncedSearch.trim()) {
      next.set('q', debouncedSearch.trim());
    } else {
      next.delete('q');
    }
    const qs = next.toString();
    navigate(qs ? `/?${qs}` : '/', { replace: location.pathname === '/' });
  }, [debouncedSearch, location.pathname, navigate, searchParams]);

  const handleCategorySelect = (slug) => {
    const next = new URLSearchParams(location.pathname === '/' ? searchParams : '');
    if (!slug || slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    next.delete('q');
    const qs = next.toString();
    navigate(qs ? `/?${qs}` : '/');
    setMenuOpen(false);
    setMoreOpen(false);
  };

  const primaryCats = categories.slice(0, 5);
  const extraCats = categories.slice(5);

  return (
    <header className="sticky top-0 z-40 border-b border-surface-border bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-5">
          <Link to="/" className="text-xl font-bold tracking-tight text-ink">
            Shopi
          </Link>
          <nav className="hidden items-center gap-4 lg:flex" aria-label="Categories">
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              className={`text-sm transition-colors hover:text-ink ${
                activeCategory === 'all' && location.pathname === '/'
                  ? 'font-medium text-ink underline underline-offset-4'
                  : 'text-ink-muted'
              }`}
            >
              All
            </button>
            {primaryCats.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategorySelect(cat.slug)}
                className={`whitespace-nowrap text-sm transition-colors hover:text-ink ${
                  activeCategory === cat.slug
                    ? 'font-medium text-ink underline underline-offset-4'
                    : 'text-ink-muted'
                }`}
              >
                {cat.name}
              </button>
            ))}
            {extraCats.length > 0 && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((prev) => !prev)}
                  className="inline-flex items-center gap-0.5 text-sm text-ink-muted hover:text-ink"
                >
                  More <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {moreOpen && (
                  <div className="absolute left-0 top-8 z-50 max-h-72 w-52 overflow-y-auto rounded-md border border-surface-border bg-white py-1 shadow-lg">
                    {extraCats.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategorySelect(cat.slug)}
                        className={`block w-full px-3 py-1.5 text-left text-sm hover:bg-surface-muted ${
                          activeCategory === cat.slug
                            ? 'font-medium text-primary'
                            : 'text-ink'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search..."
              aria-label="Navbar search"
              className="w-44 rounded-md border border-surface-border bg-surface-muted py-1.5 pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>
          <NavLink to="/orders" className="text-sm text-ink-muted hover:text-ink">
            My Orders
          </NavLink>
          <NavLink
            to="/login"
            className="inline-flex items-center gap-1.5 rounded-md border border-surface-border px-3 py-1.5 text-sm font-medium text-ink hover:bg-surface-muted"
          >
            <User className="h-4 w-4" />
            Login
          </NavLink>
          <NavLink
            to="/cart"
            aria-label="Shopping cart"
            className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-primary"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>({cartCount})</span>
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="rounded-md border border-surface-border p-1.5 text-ink hover:bg-surface-muted lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-surface-border bg-white px-4 py-4 shadow-sm lg:hidden">
          <div className="mb-4 relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products..."
              aria-label="Mobile search"
              className="w-full rounded-md border border-surface-border bg-surface-muted py-2 pl-9 pr-3 text-sm text-ink focus:border-primary focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex max-h-56 flex-col gap-2.5 overflow-y-auto">
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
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
                onClick={() => handleCategorySelect(cat.slug)}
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
            <Link to="/orders" onClick={() => setMenuOpen(false)} className="text-ink hover:underline">
              My Orders
            </Link>
            <Link to="/login" onClick={() => setMenuOpen(false)} className="text-ink hover:underline">
              Login
            </Link>
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1.5 font-medium text-ink"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>({cartCount})</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
