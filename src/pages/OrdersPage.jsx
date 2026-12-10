import { Package } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { getSavedOrders } from '../utils/ordersStorage';

export default function OrdersPage() {
  const orders = getSavedOrders();

  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-8 text-center text-2xl font-medium text-ink">My Orders</h1>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Package className="mb-4 h-14 w-14 text-amber-700/80" strokeWidth={1.5} />
          <p className="text-base font-medium text-ink">No orders yet</p>
          <p className="mt-1 text-sm text-ink-muted">
            Your order history will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-lg border border-surface-border bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-surface-border pb-3">
                <div>
                  <p className="text-sm font-semibold text-ink">{order.id}</p>
                  <p className="text-xs text-ink-muted">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className="text-base font-bold text-ink">
                  {formatCurrency(order.grandTotal)}
                </span>
              </div>
              <div className="mt-3 space-y-1 text-xs text-ink-muted">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.title} &times; {item.quantity}
                    </span>
                    <span className="text-ink">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
