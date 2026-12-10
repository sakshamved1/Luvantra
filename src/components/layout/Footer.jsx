import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-white py-6 mt-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-ink-muted sm:flex-row sm:px-6">
        <p>&copy; {CURRENT_YEAR} Luvantra. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:text-ink">
            Home
          </Link>
          <Link to="/cart" className="hover:text-ink">
            Cart
          </Link>
          <Link to="/orders" className="hover:text-ink">
            My Orders
          </Link>
          <Link to="/login" className="hover:text-ink">
            Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
