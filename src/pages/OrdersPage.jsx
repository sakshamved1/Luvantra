import { Package } from 'lucide-react';

export default function OrdersPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="mb-10 text-2xl font-medium text-ink">My Orders</h1>

      <div className="flex flex-col items-center justify-center py-8">
        <Package className="mb-4 h-14 w-14 text-amber-700/80" strokeWidth={1.5} />
        <p className="text-base font-medium text-ink">No orders yet</p>
        <p className="mt-1 text-sm text-ink-muted">
          Your order history will appear here
        </p>
      </div>
    </section>
  );
}
