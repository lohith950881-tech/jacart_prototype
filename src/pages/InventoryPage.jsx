import { useState, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { formatINR } from '../services/pricingService';
import StatusBadge, { getStockBadgeVariant } from '../components/common/StatusBadge';
import ConfirmDialog from '../components/common/ConfirmDialog';

const EMPTY_FORM = {
  name: '',
  sku: '',
  category: 'Electronics',
  price: '',
  originalPrice: '',
  stock: '',
  lowStockThreshold: 5,
  description: '',
};

export default function InventoryPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [stockFilter, setStockFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchQ =
        !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
      const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
      const threshold = p.lowStockThreshold ?? 5;
      const matchStock =
        stockFilter === 'all' ||
        (stockFilter === 'out' && p.stock <= 0) ||
        (stockFilter === 'low' && p.stock > 0 && p.stock <= threshold) ||
        (stockFilter === 'in' && p.stock > threshold);
      return matchQ && matchCat && matchStock;
    });
  }, [products, query, categoryFilter, stockFilter]);

  const openAddModal = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      stock: product.stock,
      lowStockThreshold: product.lowStockThreshold ?? 5,
      description: product.description,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || form.stock === '') return;

    if (editingProduct) {
      updateProduct(editingProduct.id, form);
    } else {
      addProduct(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F] sm:text-3xl">
            Inventory Management
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Add, edit, restock, or remove products. Changes persist in browser LocalStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
        >
          <Plus className="h-4 w-4" />
          <span>Add product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E5EA] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or SKU..."
            className="w-full rounded-full border border-[#E5E5EA] bg-[#F5F5F7] py-2 pl-10 pr-4 text-sm focus:border-[#0071E3] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F]"
          >
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            aria-label="Filter by stock status"
            className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F]"
          >
            <option value="all">All stock levels</option>
            <option value="in">In stock</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E5E5EA] bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E5EA] bg-[#F5F5F7]/70 text-xs font-medium text-[#6E6E73]">
              <th className="px-5 py-3.5">SKU</th>
              <th className="px-5 py-3.5">Product</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Price</th>
              <th className="px-5 py-3.5">Stock</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E5EA]">
            {filtered.map((product) => {
              const badge = getStockBadgeVariant(product.stock, product.lowStockThreshold);
              return (
                <tr key={product.id} className="hover:bg-[#F5F5F7]/40">
                  <td className="px-5 py-4 font-mono text-xs text-[#6E6E73]">{product.sku}</td>
                  <td className="px-5 py-4 font-medium text-[#1D1D1F]">{product.name}</td>
                  <td className="px-5 py-4 text-[#6E6E73]">{product.category}</td>
                  <td className="px-5 py-4 font-semibold text-[#1D1D1F] tabular-nums">
                    {formatINR(product.price)}
                  </td>
                  <td className="px-5 py-4">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(product.id, { stock: Math.max(0, product.stock - 1) })
                        }
                        aria-label="Decrease stock"
                        className="h-6 w-6 rounded-full border border-[#D2D2D7] text-xs hover:bg-[#F5F5F7]"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                        {product.stock}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateProduct(product.id, { stock: product.stock + 1 })}
                        aria-label="Increase stock"
                        className="h-6 w-6 rounded-full border border-[#D2D2D7] text-xs hover:bg-[#F5F5F7]"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge variant={badge.variant}>{badge.label}</StatusBadge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        aria-label={`Edit ${product.name}`}
                        className="rounded-full p-2 text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#0071E3]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(product)}
                        aria-label={`Delete ${product.name}`}
                        className="rounded-full p-2 text-[#6E6E73] hover:bg-[#FCEBEC] hover:text-[#DC3545]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-4">
              <h2 className="text-lg font-semibold text-[#1D1D1F]">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-[#6E6E73] hover:bg-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs font-medium text-[#1D1D1F]">Product name</span>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm focus:border-[#0071E3] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#1D1D1F]">SKU</span>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="JAC-EL-199"
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 font-mono text-sm focus:border-[#0071E3] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#1D1D1F]">Category</span>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm focus:border-[#0071E3] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#1D1D1F]">Price (₹)</span>
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm focus:border-[#0071E3] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[#1D1D1F]">Stock Quantity</span>
                  <input
                    required
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm focus:border-[#0071E3] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="text-xs font-medium text-[#1D1D1F]">Description</span>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="rounded-xl border border-[#D2D2D7] px-3.5 py-2 text-sm focus:border-[#0071E3] focus:outline-none"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-5 py-2 text-sm font-medium text-[#1D1D1F]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#0071E3] px-5 py-2 text-sm font-medium text-white hover:bg-[#005CBB]"
                >
                  {editingProduct ? 'Save changes' : 'Add product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete product?"
        message={`Are you sure you want to remove "${deleteTarget?.name}" from simulated inventory?`}
        confirmLabel="Delete product"
        destructive
        onConfirm={() => {
          deleteProduct(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
