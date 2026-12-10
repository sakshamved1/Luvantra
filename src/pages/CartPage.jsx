import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import Button from '../components/ui/Button';

export default function CartPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="mb-10 text-2xl font-medium text-ink">Shopping Cart</h1>

      <div className="flex flex-col items-center justify-center rounded-lg border border-surface-border bg-white p-10 shadow-sm">
        <ShoppingCart className="mb-4 h-12 w-12 text-ink-muted" strokeWidth={1.5} />
        <p className="text-base font-medium text-ink">Your cart is empty</p>
        <p className="mt-1 text-sm text-ink-muted">
          Add products from the catalog to get started.
        </p>
        <div className="mt-6 flex gap-3">
          <Link to="/">
            <Button>Continue Shopping</Button>
          </Link>
          <Link to="/checkout">
            <Button variant="outline">Go to Checkout</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
