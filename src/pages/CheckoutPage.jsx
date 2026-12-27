import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  Wallet,
  Banknote,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  ArrowLeft,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../services/pricingService';

const PAYMENT_METHODS = [
  {
    id: 'Credit Card',
    label: 'Credit Card (Simulation)',
    desc: 'Simulated academic card authorization — no real card details collected',
    icon: CreditCard,
  },
  {
    id: 'Debit Card',
    label: 'Debit Card (Simulation)',
    desc: 'Simulated bank debit flow for prototype demonstration',
    icon: CreditCard,
  },
  {
    id: 'Digital Wallet',
    label: 'Digital Wallet / UPI (Simulation)',
    desc: 'Instant simulated wallet settlement',
    icon: Wallet,
  },
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery (Simulation)',
    desc: 'Pay simulated amount upon delivery',
    icon: Banknote,
  },
];

export default function CheckoutPage() {
  const { cartItems, pricing, clearCart } = useCart();
  const { user } = useAuth();
  const { placeOrder } = useStore();
  const navigate = useNavigate();

  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || 'Aarav Sharma',
    email: user?.email || 'aarav.sharma@jacart.in',
    phone: user?.phone || '+91 98765 43210',
    address: user?.address || '42, Indiranagar 12th Main, Bengaluru, Karnataka - 560038',
  });
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-[#1D1D1F]">No items to checkout</h1>
        <p className="mt-2 text-sm text-[#6E6E73]">
          Add products to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
        >
          Browse products
        </Link>
      </div>
    );
  }

  const handleSimulatePayment = (e) => {
    e.preventDefault();
    setPaymentError('');

    if (
      !customerInfo.name.trim() ||
      !customerInfo.email.trim() ||
      !customerInfo.phone.trim() ||
      !customerInfo.address.trim()
    ) {
      setPaymentError('Please complete all customer and delivery address fields.');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);

      if (simulateFailure) {
        setPaymentError(
          'Simulated Payment Failed: Gateway declined the test transaction. Uncheck "Simulate payment failure" and retry.'
        );
        return;
      }

      const res = placeOrder({
        cartItems,
        customerInfo,
        paymentMethod,
        userId: user?.id,
      });

      if (!res.success) {
        setPaymentError(res.error);
        return;
      }

      clearCart();
      navigate(`/orders/confirmation/${res.order.id}`, { state: { order: res.order } });
    }, 500);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <div className="mb-6">
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Shopping Bag
        </Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#1D1D1F]">
          Simulated Checkout
        </h1>
      </div>

      <form onSubmit={handleSimulatePayment} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Customer & Payment */}
        <div className="space-y-6 lg:col-span-7">
          {/* Customer Info */}
          <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6">
            <h2 className="text-lg font-semibold text-[#1D1D1F]">Customer & Delivery Details</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#1D1D1F]">Full name</span>
                <input
                  type="text"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#1D1D1F]">Phone number</span>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
                />
              </label>
            </div>
            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#1D1D1F]">Email address</span>
              <input
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
              />
            </label>
            <label className="mt-4 flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#1D1D1F]">Delivery address</span>
              <textarea
                rows={2}
                value={customerInfo.address}
                onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
              />
            </label>
          </section>

          {/* Payment Method Selection */}
          <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6">
            <h2 className="text-lg font-semibold text-[#1D1D1F]">Simulated Payment Method</h2>
            <div className="mt-2 flex items-start gap-2 rounded-xl bg-[#ECF0FF]/60 p-3 text-xs text-[#00458F]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
              <p>
                No real card numbers, CVV, PIN, OTP, or banking details are collected or stored.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_METHODS.map((method) => {
                const Icon = method.icon;
                const active = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col items-start rounded-2xl border-2 p-4 text-left transition-all ${
                      active
                        ? 'border-[#0071E3] bg-[#ECF0FF]/30'
                        : 'border-[#E5E5EA] bg-white hover:border-[#D2D2D7]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon className={`h-5 w-5 ${active ? 'text-[#0071E3]' : 'text-[#6E6E73]'}`} />
                      {active && <CheckCircle2 className="h-4 w-4 text-[#0071E3]" />}
                    </div>
                    <span className="mt-2.5 text-sm font-semibold text-[#1D1D1F]">
                      {method.label}
                    </span>
                    <span className="mt-1 text-xs text-[#6E6E73]">{method.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Demo Toggle for Payment Failure */}
            <label className="mt-5 flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] px-4 py-3 text-xs text-[#1D1D1F]">
              <input
                type="checkbox"
                checked={simulateFailure}
                onChange={(e) => setSimulateFailure(e.target.checked)}
                className="h-4 w-4 rounded accent-[#DC3545]"
              />
              <span>
                <strong>Demo Option:</strong> Simulate payment failure state (for error handling
                demonstration)
              </span>
            </label>
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-6">
            <h2 className="text-lg font-semibold text-[#1D1D1F]">Order Summary</h2>

            <ul className="mt-4 divide-y divide-[#D2D2D7]/60">
              {cartItems.map((item) => (
                <li key={item.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium text-[#1D1D1F]">{item.name}</p>
                    <p className="text-xs text-[#6E6E73] tabular-nums">
                      Qty: {item.quantity} × {formatINR(item.price)}
                    </p>
                  </div>
                  <span className="font-semibold text-[#1D1D1F] tabular-nums">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2.5 border-t border-[#D2D2D7] pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Subtotal</dt>
                <dd className="tabular-nums">{formatINR(pricing.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Demo Discount</dt>
                <dd className="text-[#218838] tabular-nums">-{formatINR(pricing.discount)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Simulated GST (5%)</dt>
                <dd className="tabular-nums">{formatINR(pricing.tax)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Delivery</dt>
                <dd className="tabular-nums">
                  {pricing.deliveryCharge === 0 ? 'Free' : formatINR(pricing.deliveryCharge)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#D2D2D7] pt-3 text-base font-bold text-[#1D1D1F]">
                <dt>Total Payable</dt>
                <dd className="tabular-nums">{formatINR(pricing.total)}</dd>
              </div>
            </dl>

            {paymentError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-[#FCEBEC] bg-[#FCEBEC] p-3 text-xs font-medium text-[#9E1C28]"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC3545]" />
                <span>{paymentError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="mt-6 w-full rounded-full bg-[#0071E3] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#005CBB] disabled:opacity-50"
            >
              {isProcessing
                ? 'Simulating Payment...'
                : `Simulate Payment (${formatINR(pricing.total)})`}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
