import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ORDER_STATUSES } from '../services/orderService';
import { formatINR } from '../services/pricingService';
import StatusBadge, { getOrderStatusVariant } from '../components/common/StatusBadge';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      const matchQ =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || o.status === statusFilter;
      return matchQ && matchStatus;
    });
  }, [orders, query, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
          Admin Order Management
        </h1>
        <p className="mt-1 text-sm text-[#6E6E73]">
          Inspect simulated customer orders, update fulfillment status, or cancel orders to restore
          local stock.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Order ID or customer..."
            className="w-full rounded-full border border-[#E5E5EA] bg-[#F5F5F7] py-2 pl-10 pr-4 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter orders by status"
          className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F]"
        >
          <option value="All">All statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-12 text-center text-sm text-[#6E6E73]">
            No simulated orders match your search criteria.
          </div>
        ) : (
          filtered.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-[#E5E5EA] bg-white p-5"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5EA] pb-4 md:flex-row md:items-center">
                <div>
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
                  <p className="mt-1 text-xs text-[#6E6E73]">
                    {new Date(order.createdAt).toLocaleString('en-IN')} • {order.paymentMethod}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-[#1D1D1F] tabular-nums">
                    {formatINR(order.pricing.total)}
                  </span>
                  <select
                    value={order.status}
                    onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                    aria-label={`Update status for ${order.id}`}
                    className="rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                    Customer Details
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1D1D1F]">{order.customerName}</p>
                  <p className="text-xs text-[#6E6E73]">
                    {order.customerEmail} • {order.customerPhone}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6E73]">{order.deliveryAddress}</p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                    Ordered Items
                  </h3>
                  <ul className="mt-1 space-y-1 text-xs text-[#1D1D1F]">
                    {order.items.map((item) => (
                      <li key={item.productId} className="flex justify-between">
                        <span>
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-medium tabular-nums">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
