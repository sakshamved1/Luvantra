import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import Button from '../components/ui/Button';
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartGrandTotal,
  selectCartItemCount,
  selectCartItems,
  selectCartSubtotal,
  selectCartTotalDiscount,
} from '../features/cart/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const itemCount = useSelector(selectCartItemCount);
  const subtotal = useSelector(selectCartSubtotal);
  const totalDiscount = useSelector(selectCartTotalDiscount);
  const grandTotal = useSelector(selectCartGrandTotal);

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h1 className="mb-8 text-2xl font-medium text-ink">Shopping Cart</h1>
        <div className="flex flex-col items-center justify-center rounded-lg border border-surface-border bg-white p-10 shadow-sm">
          <ShoppingCart className="mb-4 h-12 w-12 text-ink-muted" strokeWidth={1.5} />
          <p className="text-base font-medium text-ink">Your cart is empty</p>
          <p className="mt-1 text-sm text-ink-muted">
            Add products from the catalog to get started.
          </p>
          <Link to="/" className="mt-6">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-medium text-ink">
          Shopping Cart ({itemCount})
        </h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => dispatch(clearCart())}
          className="text-red-600 hover:bg-red-50"
        >
          Clear Cart
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-lg border border-surface-border bg-white p-4 shadow-sm"
            >
              <Link to={`/product/${item.id}`} className="h-20 w-20 shrink-0">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  to={`/product/${item.id}`}
                  className="block truncate text-sm font-medium text-ink hover:underline"
                >
                  {item.title}
                </Link>
                <p className="mt-1 text-sm font-bold text-ink">
                  {formatCurrency(item.price)}
                </p>
                <div className="mt-2 inline-flex items-center rounded-md border border-surface-border">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.title}`}
                    onClick={() => dispatch(decreaseQuantity(item.id))}
                    className="p-1.5 text-ink hover:bg-surface-muted"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-medium">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.title}`}
                    onClick={() => dispatch(increaseQuantity(item.id))}
                    className="p-1.5 text-ink hover:bg-surface-muted"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-sm font-bold text-ink">
                  {formatCurrency(item.price * item.quantity)}
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${item.title}`}
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="rounded p-1 text-ink-muted hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-lg border border-surface-border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-medium text-ink">Order Summary</h2>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-ink-muted">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>Discount</span>
              <span>-{formatCurrency(totalDiscount)}</span>
            </div>
            <div className="border-t border-surface-border pt-2.5 flex justify-between text-base font-bold text-ink">
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
          <Button
            fullWidth
            className="mt-5"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </Button>
        </aside>
      </div>
    </section>
  );
}
