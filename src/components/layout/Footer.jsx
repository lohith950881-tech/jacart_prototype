import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import ConfirmDialog from '../common/ConfirmDialog';

export default function Footer({ onOpenDemoGuide }) {
  const { resetAllDemoData } = useStore();
  const { syncFromStorage } = useAuth();
  const { clearCart } = useCart();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleReset = () => {
    resetAllDemoData();
    syncFromStorage();
    clearCart();
    setConfirmOpen(false);
  };

  return (
    <footer className="border-t border-[#E5E5EA] bg-[#F5F5F7]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1D1D1F] text-xs font-bold text-white">
                J
              </span>
              <span className="text-base font-bold tracking-tight text-[#1D1D1F]">JACART</span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] border border-[#E5E5EA]">
                Prototype Demo – Simulated Data
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6E6E73]">
              Online Shopping and Inventory Management System. Shop smarter. Manage better. All
              products, orders, payments, and inventory changes are simulated in browser
              LocalStorage for academic demonstration.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Storefront
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#6E6E73]">
              <li>
                <Link to="/products" className="hover:text-[#1D1D1F]">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=Electronics" className="hover:text-[#1D1D1F]">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=Clothing" className="hover:text-[#1D1D1F]">
                  Clothing
                </Link>
              </li>
              <li>
                <Link to="/products?category=Groceries" className="hover:text-[#1D1D1F]">
                  Groceries
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-[#1D1D1F]">
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
              Presentation Tools
            </h4>
            <div className="mt-3 flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={onOpenDemoGuide}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071E3] hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Demo Walkthrough
              </button>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo Data
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#D2D2D7]/60 pt-6 text-xs text-[#6E6E73] sm:flex-row">
          <p>JACART Academic Prototype — Browser-local simulated data only.</p>
          <div className="flex items-center gap-3">
            <Link to="/admin/login" className="hover:text-[#1D1D1F]">
              Admin Portal
            </Link>
            <span>•</span>
            <Link to="/producer/login" className="hover:text-[#1D1D1F]">
              Producer Portal
            </Link>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset Demo Data?"
        message="This will restore all products, inventory stock levels, sample orders, and user profiles back to the original demonstration dataset and clear your current shopping bag."
        confirmLabel="Reset Demo Data"
        destructive
        onConfirm={handleReset}
        onCancel={() => setConfirmOpen(false)}
      />
    </footer>
  );
}
