import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';
import { formatCurrency } from '../utils/formatCurrency';
import { getSavedOrders } from '../utils/ordersStorage';

export default function OrderSuccessPage() {
  const location = useLocation();
  const order = location.state?.order || getSavedOrders()[0] || null;

  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-lg border border-surface-border bg-white p-8 shadow-sm">
        <div className="text-center">
          <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-600" />
          <h1 className="text-xl font-semibold text-ink">Order Confirmed!</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Thank you for shopping with Luvantra.
          </p>
        </div>

        {order && (
          <div className="mt-6 space-y-3 rounded-md border border-surface-border bg-surface-muted/40 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-muted">Order ID</span>
              <span className="font-semibold text-ink">{order.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Shipping To</span>
              <span className="text-right text-ink">
                {order.shipping?.name}, {order.shipping?.city}
              </span>
            </div>
            <div className="border-t border-surface-border pt-2 space-y-1 text-xs">
              {order.items?.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="truncate pr-2 text-ink-muted">
                    {item.title} &times; {item.quantity}
                  </span>
                  <span className="text-ink">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t border-surface-border pt-2 font-bold text-ink">
              <span>Total Paid</span>
              <span>{formatCurrency(order.grandTotal)}</span>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-center gap-3">
          <Link to="/orders">
            <Button variant="outline">View Orders</Button>
          </Link>
          <Link to="/">
            <Button>Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
