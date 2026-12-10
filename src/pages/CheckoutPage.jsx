import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import {
  clearCart,
  selectCartGrandTotal,
  selectCartItems,
  selectCartSubtotal,
  selectCartTotalDiscount,
} from '../features/cart/cartSlice';
import { addToast } from '../features/toast/toastSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { saveOrder } from '../utils/ordersStorage';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'upi', label: 'UPI' },
  { id: 'cod', label: 'Cash on Delivery' },
];

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const totalDiscount = useSelector(selectCartTotalDiscount);
  const grandTotal = useSelector(selectCartGrandTotal);

  const [form, setForm] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    pin: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12 text-center">
        <h1 className="mb-3 text-2xl font-medium text-ink">Checkout</h1>
        <p className="text-sm text-ink-muted">Your cart is empty.</p>
        <Link to="/" className="mt-5 inline-block">
          <Button>Browse Products</Button>
        </Link>
      </section>
    );
  }

  const updateField = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Valid email is required.';
    }
    if (!/^\d{7,15}$/.test(form.phone.replace(/[\s-]/g, ''))) {
      errs.phone = 'Enter a valid phone number (7-15 digits).';
    }
    if (!form.address.trim()) errs.address = 'Shipping address is required.';
    if (!form.city.trim()) errs.city = 'City is required.';
    if (!/^[A-Za-z0-9\s-]{4,10}$/.test(form.pin.trim())) {
      errs.pin = 'Enter a valid PIN / ZIP code.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Save mock order locally, clear cart, and pass order state to confirmation page
    const order = saveOrder({
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      shipping: { ...form },
      paymentMethod,
      items,
      subtotal,
      totalDiscount,
      grandTotal,
    });
    dispatch(clearCart());
    dispatch(addToast({ message: `Order ${order.id} placed!`, type: 'success' }));
    navigate('/order-success', { state: { order }, replace: true });
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <h1 className="mb-6 text-2xl font-medium text-ink">Checkout</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-lg border border-surface-border bg-white p-6 shadow-sm lg:col-span-2"
        >
          <h2 className="text-lg font-medium text-ink">Shipping Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input id="co-name" label="Full Name" value={form.name} onChange={updateField('name')} error={errors.name} />
            <Input id="co-email" type="email" label="Email" value={form.email} onChange={updateField('email')} error={errors.email} />
          </div>
          <Input id="co-phone" type="tel" label="Phone Number" value={form.phone} onChange={updateField('phone')} error={errors.phone} />
          <Input id="co-address" label="Address" value={form.address} onChange={updateField('address')} error={errors.address} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input id="co-city" label="City" value={form.city} onChange={updateField('city')} error={errors.city} />
            <Input id="co-pin" label="PIN / ZIP Code" value={form.pin} onChange={updateField('pin')} error={errors.pin} />
          </div>

          <div className="pt-2">
            <h3 className="mb-2 text-sm font-medium text-ink">Payment Method (Mock)</h3>
            <div className="grid gap-2 sm:grid-cols-3">
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.id}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border p-2.5 text-xs font-medium ${
                    paymentMethod === pm.id
                      ? 'border-primary bg-primary-light/50 text-primary'
                      : 'border-surface-border text-ink'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                  />
                  {pm.label}
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" fullWidth className="mt-2">
            Place Order ({formatCurrency(grandTotal)})
          </Button>
        </form>

        <aside className="h-fit rounded-lg border border-surface-border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-lg font-medium text-ink">Order Summary</h2>
          <div className="max-h-60 space-y-2 overflow-y-auto border-b border-surface-border pb-3 text-xs">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between gap-2">
                <span className="truncate text-ink">
                  {item.title} &times; {item.quantity}
                </span>
                <span className="shrink-0 font-medium text-ink">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between text-ink-muted">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>Discount</span>
              <span>-{formatCurrency(totalDiscount)}</span>
            </div>
            <div className="flex justify-between border-t border-surface-border pt-2 text-base font-bold text-ink">
              <span>Grand Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
