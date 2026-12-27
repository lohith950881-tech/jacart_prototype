import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { formatINR, PRICING_RULES } from '../services/pricingService';
import ProductVisual from '../components/common/ProductVisual';

export default function CartPage() {
  const { cartItems, pricing, updateQuantity, removeFromCart } = useCart();
  const { products } = useStore();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7]/60 px-6 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#6E6E73] shadow-xs">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-semibold text-[#1D1D1F]">Your shopping bag is empty</h1>
          <p className="mt-2 max-w-md text-sm text-[#6E6E73]">
            Looks like you haven&apos;t added any products yet. Explore our catalog to start
            shopping.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
          >
            <span>Continue shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[#E5E5EA] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">Shopping Bag</h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Saved automatically in browser LocalStorage
          </p>
        </div>
        <Link to="/products" className="text-sm font-medium text-[#0071E3] hover:underline">
          ← Continue shopping
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Cart Items */}
        <div className="space-y-4 lg:col-span-8">
          {cartItems.map((item) => {
            const liveProduct = products.find((p) => p.id === item.id);
            const maxStock = liveProduct ? liveProduct.stock : item.quantity;

            return (
              <div
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Link to={`/products/${item.id}`} className="h-20 w-20 shrink-0">
                    <ProductVisual
                      image={item.image || liveProduct?.image}
                      alt={item.name}
                      icon={item.icon}
                      category={item.category}
                      accentBg={item.accentBg}
                      size="sm"
                      className="h-full w-full"
                    />
                  </Link>
                  <div>
                    <p className="text-xs font-medium text-[#6E6E73]">{item.category}</p>
                    <Link
                      to={`/products/${item.id}`}
                      className="text-base font-semibold text-[#1D1D1F] hover:text-[#0071E3]"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm font-medium text-[#1D1D1F] tabular-nums">
                      {formatINR(item.price)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-full border border-[#D2D2D7] bg-[#F5F5F7] p-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= maxStock}
                      aria-label="Increase quantity"
                      className="flex h-7 w-7 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-white disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="w-24 text-right text-base font-semibold text-[#1D1D1F] tabular-nums">
                    {formatINR(item.price * item.quantity)}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-2 text-[#6E6E73] transition-colors hover:bg-[#FCEBEC] hover:text-[#DC3545]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-6">
            <h2 className="text-lg font-semibold text-[#1D1D1F]">Order Summary</h2>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Subtotal</dt>
                <dd className="font-medium text-[#1D1D1F] tabular-nums">
                  {formatINR(pricing.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">
                  Demo Discount ({pricing.discount > 0 ? '10% off ≥ ₹2,000' : 'Orders ≥ ₹2,000'})
                </dt>
                <dd className="font-medium text-[#218838] tabular-nums">
                  -{formatINR(pricing.discount)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Simulated GST (5%)</dt>
                <dd className="font-medium text-[#1D1D1F] tabular-nums">
                  {formatINR(pricing.tax)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#6E6E73]">Delivery Charge</dt>
                <dd className="font-medium text-[#1D1D1F] tabular-nums">
                  {pricing.deliveryCharge === 0 ? 'Free' : formatINR(pricing.deliveryCharge)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#D2D2D7] pt-3 text-base font-bold text-[#1D1D1F]">
                <dt>Final Total</dt>
                <dd className="tabular-nums">{formatINR(pricing.total)}</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-white p-3 text-xs text-[#6E6E73] border border-[#E5E5EA]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0071E3]" />
              <span>
                Academic Demo Rules: Free delivery at {formatINR(PRICING_RULES.FREE_DELIVERY_THRESHOLD)}+, 10% discount at {formatINR(PRICING_RULES.DISCOUNT_THRESHOLD)}+.
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0071E3] py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
            >
              <span>Proceed to checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
