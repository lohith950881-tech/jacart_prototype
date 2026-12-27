import { useParams, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Package, ArrowRight, ClipboardList } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../services/pricingService';
import StatusBadge from '../components/common/StatusBadge';

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const location = useLocation();
  const { orders } = useStore();

  const order = location.state?.order || orders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-[#1D1D1F]">Order not found</h1>
        <p className="mt-2 text-sm text-[#6E6E73]">
          We couldn&apos;t locate this simulated order in LocalStorage.
        </p>
        <Link
          to="/orders"
          className="mt-6 inline-flex rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white"
        >
          View all orders
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="rounded-3xl border border-[#E5E5EA] bg-white p-8 shadow-[0_4px_24px_rgba(29,29,31,0.06)]"
      >
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 220, damping: 16 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF7ED] text-[#218838]"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1D1D1F]">
            Order Confirmed
          </h1>
          <p className="mt-1.5 text-sm text-[#6E6E73]">
            Thank you, {order.customerName}. Your simulated order has been placed and local
            inventory has been updated.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <span className="rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3.5 py-1 font-mono text-xs font-semibold text-[#1D1D1F]">
              {order.id}
            </span>
            <StatusBadge variant="success">{order.paymentStatus}</StatusBadge>
          </div>
        </div>

        {/* Details */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E5E5EA] pt-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
              Delivery Address
            </h2>
            <p className="mt-2 text-sm font-medium text-[#1D1D1F]">{order.customerName}</p>
            <p className="mt-0.5 text-sm text-[#6E6E73]">{order.deliveryAddress}</p>
            <p className="mt-0.5 text-xs text-[#6E6E73]">{order.customerPhone}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
              Payment Summary
            </h2>
            <p className="mt-2 text-sm text-[#1D1D1F]">{order.paymentMethod}</p>
            <p className="mt-1 text-2xl font-bold text-[#1D1D1F] tabular-nums">
              {formatINR(order.pricing.total)}
            </p>
          </div>
        </div>

        {/* Ordered Products */}
        <div className="mt-6 border-t border-[#E5E5EA] pt-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#1D1D1F]">
            <Package className="h-4 w-4 text-[#0071E3]" />
            Ordered Products ({order.items.length})
          </h2>
          <ul className="mt-3 divide-y divide-[#E5E5EA]">
            {order.items.map((item) => (
              <li
                key={item.productId}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-[#1D1D1F]">{item.name}</p>
                  <p className="font-mono text-xs text-[#6E6E73]">
                    {item.sku} • Qty: {item.quantity}
                  </p>
                </div>
                <span className="font-semibold text-[#1D1D1F] tabular-nums">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/products"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3 text-sm font-medium text-white hover:bg-[#005CBB]"
          >
            <span>Continue shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/orders"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3 text-sm font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
          >
            <ClipboardList className="h-4 w-4" />
            <span>View orders</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
