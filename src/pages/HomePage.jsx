import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Cpu,
  Shirt,
  ShoppingBasket,
  Package,
  Truck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/products/ProductCard';
import { formatINR } from '../services/pricingService';

const CATEGORY_CARDS = [
  {
    name: 'Electronics',
    subtitle: 'Audio, wearables & tech',
    icon: Cpu,
    bg: '#EEF2FF',
  },
  {
    name: 'Clothing',
    subtitle: 'Everyday essentials & layers',
    icon: Shirt,
    bg: '#FEF3C7',
  },
  {
    name: 'Groceries',
    subtitle: 'Pantry staples & coffee',
    icon: ShoppingBasket,
    bg: '#ECFDF5',
  },
  {
    name: 'Others',
    subtitle: 'Workspace & lifestyle',
    icon: Package,
    bg: '#F5F5F7',
  },
];

export default function HomePage() {
  const { products } = useStore();

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E5E5EA] bg-[#F5F5F7]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-medium text-[#0071E3] border border-[#E5E5EA]">
              <Sparkles className="h-3.5 w-3.5" />
              JACART Storefront & Inventory System
            </span>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#1D1D1F] sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Shop smarter.
              <br />
              <span className="text-[#6E6E73]">Manage better.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
              A clean, minimalist commerce experience paired with real-time simulated inventory
              tracking. Browse curated essentials in Electronics, Clothing, Groceries, and
              Workspace gear.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
              >
                <span>Shop now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/orders"
                className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-6 py-3 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
              >
                <span>Track Orders</span>
              </Link>
            </div>
          </div>

          {/* Hero Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-[0_12px_36px_rgba(29,29,31,0.06)]">
              <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#6E6E73]">Featured Release</p>
                  <h2 className="mt-0.5 text-lg font-semibold text-[#1D1D1F]">
                    Studio Wireless ANC Headphones
                  </h2>
                </div>
                <span className="rounded-full bg-[#EAF7ED] px-3 py-1 text-xs font-medium text-[#155724]">
                  In stock
                </span>
              </div>
              <div className="my-5 flex h-52 items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#F5F5F7] p-5">
                <img
                  src="/images/headphones.jpg"
                  alt="Studio Wireless ANC Headphones"
                  className="h-44 w-44 rounded-xl object-cover shadow-xs"
                />
                <div className="flex-1 text-right">
                  <p className="font-mono text-xs text-[#00458F]">SKU: JAC-EL-101</p>
                  <p className="mt-2 text-3xl font-bold text-[#1D1D1F] tabular-nums">
                    {formatINR(2999)}
                  </p>
                  <p className="mt-1 text-xs text-[#6E6E73]">40h Battery • Bluetooth 5.3</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#6E6E73]">Free delivery on orders ₹999+</span>
                <Link
                  to="/products/prod-el-01"
                  className="text-sm font-medium text-[#0071E3] hover:underline"
                >
                  View product →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Shortcuts */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
              Shop by category
            </h2>
            <p className="mt-1 text-sm text-[#6E6E73]">
              Explore four curated departments backed by live simulated stock.
            </p>
          </div>
          <Link
            to="/products"
            className="text-sm font-medium text-[#0071E3] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {CATEGORY_CARDS.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group flex flex-col items-center rounded-2xl border border-[#E5E5EA] bg-white p-6 text-center transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(29,29,31,0.06)]"
              >
                <div
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105"
                  style={{ backgroundColor: cat.bg }}
                >
                  <Icon className="h-7 w-7 text-[#1D1D1F]" strokeWidth={1.6} />
                </div>
                <h3 className="text-base font-semibold text-[#1D1D1F]">{cat.name}</h3>
                <p className="mt-1 text-xs text-[#6E6E73]">{cat.subtitle}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#F5F5F7]/70 py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                Featured products
              </h2>
              <p className="mt-1 text-sm text-[#6E6E73]">
                Handpicked essentials across electronics, apparel, and pantry.
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-[#0071E3] hover:underline"
            >
              Browse catalog →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-3xl bg-[#1D1D1F] p-8 text-white">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <Truck className="h-3.5 w-3.5" />
                Academic Pricing Rule
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                10% Demo Discount on Orders ₹2,000+
              </h3>
              <p className="mt-2 text-sm text-[#F5F5F7]/80">
                Automatically applied in your shopping bag alongside 5% simulated GST and free
                delivery above ₹999.
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#005CBB]"
              >
                Explore store
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0071E3] border border-[#E5E5EA]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Live Inventory Sync
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                Real-Time Stock Availability
              </h3>
              <p className="mt-2 text-sm text-[#6E6E73]">
                Every product displays live simulated stock levels. Cancel an eligible order
                anytime from My Orders to automatically restore inventory.
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/orders"
                className="inline-flex items-center gap-2 rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-xs font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
              >
                View my orders
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="border-t border-[#E5E5EA] bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                New arrivals
              </h2>
              <p className="mt-1 text-sm text-[#6E6E73]">
                Recently added items ready for immediate simulated checkout.
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-[#0071E3] hover:underline"
            >
              See all →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
