import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ClipboardList, ChevronDown, ChevronUp, XCircle, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CANCELLABLE_STATUSES } from '../services/orderService';
import { formatINR } from '../services/pricingService';
import StatusBadge, { getOrderStatusVariant } from '../components/common/StatusBadge';
import ConfirmDialog from '../components/common/ConfirmDialog';

export default function OrdersPage() {
  const { id: selectedOrderId } = useParams();
  const { orders, cancelOrder } = useStore();
  const [expandedId, setExpandedId] = useState(selectedOrderId || orders[0]?.id || null);
  const [cancelTargetId, setCancelTargetId] = useState(null);

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6">
        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7]/60 px-6 py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#6E6E73] shadow-xs">
            <ClipboardList className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-semibold text-[#1D1D1F]">No orders found</h1>
          <p className="mt-2 max-w-md text-sm text-[#6E6E73]">
            You haven&apos;t placed any simulated orders yet. Start browsing to place your first
            order.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-7 py-3 text-sm font-medium text-white hover:bg-[#005CBB]"
          >
            <span>Browse products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      <div className="border-b border-[#E5E5EA] pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">My Orders</h1>
        <p className="mt-1 text-sm text-[#6E6E73]">
          Simulated order history persisted in browser LocalStorage. Eligible orders can be
          cancelled to restore local stock.
        </p>
      </div>

      <div className="mt-8 space-y-4">
        {orders.map((order) => {
          const isExpanded = expandedId === order.id;
          const canCancel = CANCELLABLE_STATUSES.includes(order.status);

          return (
            <article
              key={order.id}
              className="rounded-2xl border border-[#E5E5EA] bg-white transition-shadow hover:shadow-xs"
            >
              <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-sm font-semibold text-[#1D1D1F]">
                      {order.id}
                    </span>
                    <StatusBadge variant={getOrderStatusVariant(order.status)}>
                      {order.status}
                    </StatusBadge>
                    <span className="rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-xs text-[#6E6E73]">
                      {order.paymentStatus}
                    </span>
                  </div>
                  <p className="text-xs text-[#6E6E73]">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}{' '}
                    • {order.items.length} item(s) • {order.customerName}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="text-lg font-bold text-[#1D1D1F] tabular-nums">
                    {formatINR(order.pricing.total)}
                  </span>

                  <div className="flex items-center gap-2">
                    {canCancel && (
                      <button
                        type="button"
                        onClick={() => setCancelTargetId(order.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FCEBEC] px-3.5 py-1.5 text-xs font-medium text-[#9E1C28] transition-colors hover:bg-[#DC3545] hover:text-white"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Cancel order</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : order.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
                    >
                      <span>{isExpanded ? 'Hide details' : 'Order details'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-[#E5E5EA] bg-[#F5F5F7]/50 p-5">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="md:col-span-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                        Ordered Products
                      </h3>
                      <ul className="mt-2.5 divide-y divide-[#E5E5EA] rounded-xl border border-[#E5E5EA] bg-white px-4">
                        {order.items.map((item) => (
                          <li
                            key={item.productId}
                            className="flex items-center justify-between py-3 text-sm"
                          >
                            <div>
                              <Link
                                to={`/products/${item.productId}`}
                                className="font-medium text-[#1D1D1F] hover:text-[#0071E3]"
                              >
                                {item.name}
                              </Link>
                              <p className="font-mono text-xs text-[#6E6E73]">
                                {item.sku} • Qty: {item.quantity} × {formatINR(item.price)}
                              </p>
                            </div>
                            <span className="font-semibold text-[#1D1D1F] tabular-nums">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-xl border border-[#E5E5EA] bg-white p-4">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                          Delivery & Payment
                        </h3>
                        <p className="mt-2 text-xs text-[#1D1D1F]">{order.deliveryAddress}</p>
                        <p className="mt-2 text-xs text-[#6E6E73]">
                          Method: <span className="text-[#1D1D1F]">{order.paymentMethod}</span>
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#E5E5EA] bg-white p-4 text-xs">
                        <div className="flex justify-between py-1">
                          <span className="text-[#6E6E73]">Subtotal</span>
                          <span className="tabular-nums">{formatINR(order.pricing.subtotal)}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-[#6E6E73]">Discount</span>
                          <span className="text-[#218838] tabular-nums">
                            -{formatINR(order.pricing.discount)}
                          </span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-[#6E6E73]">Simulated GST</span>
                          <span className="tabular-nums">{formatINR(order.pricing.tax)}</span>
                        </div>
                        <div className="flex justify-between border-t border-[#E5E5EA] pt-2 font-bold text-[#1D1D1F]">
                          <span>Total</span>
                          <span className="tabular-nums">{formatINR(order.pricing.total)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <ConfirmDialog
        open={Boolean(cancelTargetId)}
        title="Cancel this order?"
        message={`Cancelling order ${cancelTargetId} will mark it as Cancelled and restore the ordered item quantities back into simulated local inventory.`}
        confirmLabel="Yes, cancel order"
        destructive
        onConfirm={() => {
          cancelOrder(cancelTargetId);
          setCancelTargetId(null);
        }}
        onCancel={() => setCancelTargetId(null)}
      />
    </div>
  );
}
