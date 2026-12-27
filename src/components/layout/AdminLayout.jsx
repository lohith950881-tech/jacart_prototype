import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Boxes,
  ClipboardList,
  ArrowLeft,
  Menu,
  X,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import ConfirmDialog from '../common/ConfirmDialog';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { resetAllDemoData } = useStore();
  const { syncFromStorage } = useAuth();
  const { clearCart } = useCart();

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#0071E3] text-white shadow-xs'
        : 'text-[#1D1D1F]/80 hover:bg-[#E8E8ED]/70 hover:text-[#1D1D1F]'
    }`;

  const handleReset = () => {
    resetAllDemoData();
    syncFromStorage();
    clearCart();
    setConfirmOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      {/* Desktop Fixed 256px Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#E5E5EA] bg-[#F5F5F7] p-5 lg:flex">
        <div>
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D1D1F] text-sm font-bold text-white">
                J
              </span>
              <div>
                <span className="block text-base font-bold leading-none">JACART</span>
                <span className="text-[11px] font-medium text-[#6E6E73]">Admin Console</span>
              </div>
            </Link>
          </div>

          <div className="mt-4 rounded-xl border border-[#E5E5EA] bg-white px-3 py-2 text-[11px] font-medium text-[#6E6E73]">
            Prototype Demo – Simulated Data
          </div>

          <nav className="mt-6 flex flex-col gap-1.5" aria-label="Admin navigation">
            <NavLink to="/admin" end className={navLinkClass}>
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/admin/inventory" className={navLinkClass}>
              <Boxes className="h-4 w-4" />
              <span>Inventory</span>
            </NavLink>
            <NavLink to="/admin/orders" className={navLinkClass}>
              <ClipboardList className="h-4 w-4" />
              <span>Orders</span>
            </NavLink>
          </nav>
        </div>

        <div className="space-y-2 border-t border-[#E5E5EA] pt-4">
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-[#6E6E73] transition-colors hover:bg-white hover:text-[#1D1D1F]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Demo Data</span>
          </button>
          <Link
            to="/"
            className="flex w-full items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-[#1D1D1F] border border-[#E5E5EA] transition-colors hover:bg-[#E8E8ED]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Storefront</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-64 flex-col justify-between bg-[#F5F5F7] p-5 shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-base font-bold">JACART Admin</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="rounded-full p-1.5 text-[#6E6E73] hover:bg-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-1.5">
                <NavLink
                  to="/admin"
                  end
                  onClick={() => setSidebarOpen(false)}
                  className={navLinkClass}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </NavLink>
                <NavLink
                  to="/admin/inventory"
                  onClick={() => setSidebarOpen(false)}
                  className={navLinkClass}
                >
                  <Boxes className="h-4 w-4" />
                  <span>Inventory</span>
                </NavLink>
                <NavLink
                  to="/admin/orders"
                  onClick={() => setSidebarOpen(false)}
                  className={navLinkClass}
                >
                  <ClipboardList className="h-4 w-4" />
                  <span>Orders</span>
                </NavLink>
              </nav>
            </div>
            <Link
              to="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-2 rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-sm font-medium"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Storefront</span>
            </Link>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex h-16 items-center justify-between border-b border-[#E5E5EA] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#0071E3]" />
              <span className="text-sm font-semibold text-[#1D1D1F]">
                Simulated Operations & Inventory Workspace
              </span>
            </div>
          </div>

          <Link
            to="/products"
            className="rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
          >
            View Store
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset Demo Data?"
        message="This will restore all products, inventory quantities, orders, and user profiles back to their initial sample state."
        confirmLabel="Reset Demo Data"
        destructive
        onConfirm={handleReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
