import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const DEMO_STEPS = [
  { step: 1, title: 'Open homepage', path: '/' },
  { step: 2, title: 'Browse products', path: '/products' },
  { step: 3, title: 'Search for a product', path: '/products?q=Headphones' },
  { step: 4, title: 'Open product details', path: '/products/prod-el-01' },
  { step: 5, title: 'Add product to cart', path: '/products/prod-el-01' },
  { step: 6, title: 'Proceed to checkout', path: '/cart' },
  { step: 7, title: 'Simulate payment', path: '/checkout' },
  { step: 8, title: 'View order confirmation', path: '/orders' },
  { step: 9, title: 'Open order history', path: '/orders' },
  { step: 10, title: 'Open Admin Portal (/admin/login)', path: '/admin/login' },
  { step: 11, title: 'Open Producer Portal (/producer/login)', path: '/producer/login' },
  { step: 12, title: 'Reset demo data (in footer or sidebar)', path: '/' },
];

export default function DemoGuideModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-guide-title"
    >
      <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E5E5EA] bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ECF0FF] text-[#0071E3]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 id="demo-guide-title" className="text-lg font-semibold text-[#1D1D1F]">
                JACART Presentation Walkthrough
              </h3>
              <p className="text-xs text-[#6E6E73]">
                12-step guided flow for faculty evaluation & live demo
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough"
            className="rounded-full p-1.5 text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-5 space-y-2">
          {DEMO_STEPS.map((item) => (
            <li key={item.step}>
              <Link
                to={item.path}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl border border-[#E5E5EA] bg-[#F5F5F7]/60 px-3.5 py-2.5 text-sm transition-colors hover:border-[#0071E3]/40 hover:bg-[#ECF0FF]/40"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[#0071E3] border border-[#E5E5EA] tabular-nums">
                    {item.step}
                  </span>
                  <span className="font-medium text-[#1D1D1F]">{item.title}</span>
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#6E6E73]/50" />
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#0071E3] px-5 py-2 text-sm font-medium text-white hover:bg-[#005CBB]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
