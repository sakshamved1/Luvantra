import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function CheckoutPage() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/order-success');
  };

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-center text-2xl font-medium text-ink">Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-md border border-surface-border bg-white p-6 shadow-sm"
      >
        <Input
          id="checkout-name"
          label="Full Name"
          placeholder="Enter full name"
          required
        />
        <Input
          id="checkout-address"
          label="Shipping Address"
          placeholder="Enter street address"
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input id="checkout-city" label="City" placeholder="City" required />
          <Input
            id="checkout-zip"
            label="Postal Code"
            placeholder="Postal code"
            required
          />
        </div>
        <Button type="submit" fullWidth>
          Place Order
        </Button>
      </form>
    </section>
  );
}
