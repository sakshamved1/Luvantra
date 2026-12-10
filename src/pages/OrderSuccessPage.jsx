import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';

export default function OrderSuccessPage() {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-md border border-surface-border bg-white p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-600" />
        <h1 className="text-xl font-semibold text-ink">Order Confirmed!</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Thank you for shopping with Shopi. Your order has been placed.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/orders">
            <Button variant="outline">View Orders</Button>
          </Link>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
