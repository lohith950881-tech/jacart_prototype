import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ClipboardList,
  Users,
  IndianRupee,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { REVENUE_CHART_DATA } from '../data/orders';
import { formatINR } from '../services/pricingService';
import StatusBadge, {
  getOrderStatusVariant,
  getStockBadgeVariant,
} from '../components/common/StatusBadge';

export default function AdminDashboard() {
  const { products, orders, users } = useStore();

  const stats = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = activeOrders.reduce((sum, o) => sum + (o.pricing?.total || 0), 0);
    const customersCount = users.filter((u) => u.role === 'customer').length;
    const lowStockProducts = products.filter(
      (p) => p.stock <= (p.lowStockThreshold ?? 5)
    );

    const categoryBreakdown = CATEGORIES.map((cat) => {
      const catProducts = products.filter((p) => p.category === cat);
      const totalUnits = catProducts.reduce((sum, p) => sum + p.stock, 0);
      return {
        category: cat,
        count: catProducts.length,
        totalUnits,
      };
    });

    return {
      totalProducts: products.length,
      totalOrders: orders.length,
      customersCount,
      totalRevenue,
      lowStockProducts,
      categoryBreakdown,
    };
  }, [products, orders, users]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            All statistics below are derived live from simulated LocalStorage data.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            to="/admin/inventory"
            className="rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white hover:bg-[#005CBB]"
          >
            Manage Inventory
          </Link>
          <Link
            to="/admin/orders"
            className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
          >
            View Orders
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6E6E73]">Simulated Revenue</span>
            <IndianRupee className="h-4 w-4 text-[#0071E3]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {formatINR(stats.totalRevenue)}
          </p>
          <p className="mt-1 text-xs text-[#218838]">Derived from non-cancelled demo orders</p>
        </article>

        <article className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6E6E73]">Total Demo Orders</span>
            <ClipboardList className="h-4 w-4 text-[#0071E3]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {stats.totalOrders}
          </p>
          <p className="mt-1 text-xs text-[#6E6E73]">Persisted in jacart_orders</p>
        </article>

        <article className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6E6E73]">Total Products</span>
            <Package className="h-4 w-4 text-[#0071E3]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {stats.totalProducts}
          </p>
          <p className="mt-1 text-xs text-[#B36205] tabular-nums">
            {stats.lowStockProducts.length} low or out of stock
          </p>
        </article>

        <article className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#6E6E73]">Demo Customers</span>
            <Users className="h-4 w-4 text-[#0071E3]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {stats.customersCount}
          </p>
          <p className="mt-1 text-xs text-[#6E6E73]">Simulated local profiles</p>
        </article>
      </div>

      {/* Chart + Inventory Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-[#1D1D1F]">
                Simulated Monthly Sales Trend
              </h2>
              <p className="text-xs text-[#6E6E73]">Mock 6-month revenue overview (INR)</p>
            </div>
          </div>
          <div className="mt-5 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="jacartBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0071E3" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#0071E3" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5EA" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6E6E73' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: '#6E6E73' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `₹${v / 1000}k`}
                />
                <Tooltip
                  formatter={(value) => [formatINR(value), 'Simulated Revenue']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E5EA',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#0071E3"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#jacartBlue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6 lg:col-span-4">
          <h2 className="text-base font-semibold text-[#1D1D1F]">Inventory Overview</h2>
          <p className="text-xs text-[#6E6E73]">Stock distribution across categories</p>

          <div className="mt-5 space-y-4">
            {stats.categoryBreakdown.map((item) => (
              <div
                key={item.category}
                className="flex items-center justify-between rounded-xl border border-[#E5E5EA] bg-[#F5F5F7]/60 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#1D1D1F]">{item.category}</p>
                  <p className="text-xs text-[#6E6E73] tabular-nums">{item.count} SKUs</p>
                </div>
                <span className="font-mono text-sm font-semibold text-[#1D1D1F] tabular-nums">
                  {item.totalUnits} units
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Low Stock + Recent Orders */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[#1D1D1F]">
              <AlertTriangle className="h-4 w-4 text-[#B36205]" />
              Low & Out-of-Stock Alerts
            </h2>
            <Link
              to="/admin/inventory"
              className="text-xs font-medium text-[#0071E3] hover:underline"
            >
              Restock →
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {stats.lowStockProducts.length === 0 ? (
              <p className="text-sm text-[#6E6E73]">All products are well stocked.</p>
            ) : (
              stats.lowStockProducts.slice(0, 6).map((p) => {
                const badge = getStockBadgeVariant(p.stock, p.lowStockThreshold);
                return (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5E5EA] px-3.5 py-2.5"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-sm font-medium text-[#1D1D1F]">{p.name}</p>
                      <p className="font-mono text-xs text-[#6E6E73]">{p.sku}</p>
                    </div>
                    <StatusBadge variant={badge.variant}>{badge.label}</StatusBadge>
                  </div>
                );
              })
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#1D1D1F]">Recent Simulated Orders</h2>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:underline"
            >
              <span>All orders</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5E5EA]">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E5E5EA] bg-[#F5F5F7]/70 text-xs font-medium text-[#6E6E73]">
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EA]">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-[#F5F5F7]/40">
                    <td className="px-4 py-3 font-mono text-xs font-medium text-[#1D1D1F]">
                      {order.id}
                    </td>
                    <td className="px-4 py-3 text-[#1D1D1F]">{order.customerName}</td>
                    <td className="px-4 py-3 font-semibold text-[#1D1D1F] tabular-nums">
                      {formatINR(order.pricing.total)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge variant={getOrderStatusVariant(order.status)}>
                        {order.status}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
