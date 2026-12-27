import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Factory, PackagePlus, ArrowLeft, LogOut, Plus, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../data/products';
import { formatINR } from '../services/pricingService';
import StatusBadge, { getStockBadgeVariant } from '../components/common/StatusBadge';
import toast from 'react-hot-toast';

export default function ProducerDashboard() {
  const { products, updateProduct, addProduct } = useStore();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: 'Electronics',
    price: '',
    stock: '',
    description: '',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) => !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
  }, [products, query]);

  const lowStockCount = products.filter((p) => p.stock <= (p.lowStockThreshold ?? 5)).length;
  const totalUnits = products.reduce((sum, p) => sum + p.stock, 0);

  const handleDispatchBatch = (product, batchSize = 10) => {
    updateProduct(product.id, { stock: product.stock + batchSize });
    toast.success(`Dispatched +${batchSize} units for ${product.name}`);
  };

  const handleAddSupplyProduct = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || form.stock === '') return;
    addProduct(form);
    setForm({
      name: '',
      sku: '',
      category: 'Electronics',
      price: '',
      stock: '',
      description: '',
    });
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      <header className="border-b border-[#E5E5EA] bg-white">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECF0FF] text-[#0071E3]">
              <Factory className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-sm font-bold leading-none">JACART Producer Portal</span>
              <span className="text-xs text-[#6E6E73]">
                {user?.companyName || user?.name}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Storefront</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FCEBEC] px-3.5 py-1.5 text-xs font-medium text-[#9E1C28] hover:bg-[#DC3545] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] space-y-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Supply & Replenishment Console
            </h1>
            <p className="mt-1 text-sm text-[#6E6E73]">
              Dispatch new stock batches or list new supplier products directly to simulated
              catalog inventory.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
          >
            <PackagePlus className="h-4 w-4" />
            <span>Submit New Product</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
            <p className="text-xs font-medium text-[#6E6E73]">Supplied SKUs</p>
            <p className="mt-2 text-2xl font-bold tabular-nums">{products.length}</p>
          </div>
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
            <p className="text-xs font-medium text-[#6E6E73]">Total Warehouse Units</p>
            <p className="mt-2 text-2xl font-bold tabular-nums">{totalUnits}</p>
          </div>
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
            <p className="text-xs font-medium text-[#6E6E73]">Needs Replenishment</p>
            <p className="mt-2 text-2xl font-bold text-[#B36205] tabular-nums">{lowStockCount}</p>
          </div>
        </div>

        {/* Search */}
        <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SKU or product..."
              className="w-full rounded-full border border-[#E5E5EA] bg-[#F5F5F7] py-2 pl-10 pr-4 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Replenishment Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#E5E5EA] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E5EA] bg-[#F5F5F7]/70 text-xs font-medium text-[#6E6E73]">
                <th className="px-5 py-3.5">SKU</th>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Unit Price</th>
                <th className="px-5 py-3.5">Current Stock</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Replenish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EA]">
              {filtered.map((product) => {
                const badge = getStockBadgeVariant(product.stock, product.lowStockThreshold);
                return (
                  <tr key={product.id} className="hover:bg-[#F5F5F7]/40">
                    <td className="px-5 py-4 font-mono text-xs text-[#6E6E73]">{product.sku}</td>
                    <td className="px-5 py-4 font-medium">{product.name}</td>
                    <td className="px-5 py-4 text-[#6E6E73]">{product.category}</td>
                    <td className="px-5 py-4 font-semibold tabular-nums">
                      {formatINR(product.price)}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs font-semibold tabular-nums">
                      {product.stock}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge variant={badge.variant}>{badge.label}</StatusBadge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDispatchBatch(product, 10)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#ECF0FF] px-3.5 py-1.5 text-xs font-medium text-[#00458F] transition-colors hover:bg-[#0071E3] hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Dispatch +10</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-4">
              <h2 className="text-lg font-semibold">Submit New Supplier Product</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#6E6E73] hover:bg-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleAddSupplyProduct} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs font-medium">Product name</span>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm focus:border-[#0071E3] focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium">SKU</span>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="SUP-EL-901"
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 font-mono text-sm"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium">Category</span>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium">Unit Price (₹)</span>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium">Initial Supply Batch</span>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm"
                  />
                </label>
                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs font-medium">Description</span>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm"
                  />
                </label>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-5 py-2 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#0071E3] px-5 py-2 text-sm font-medium text-white hover:bg-[#005CBB]"
                >
                  Add to Catalog
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
