import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ShoppingBag,
  Zap,
  Minus,
  Plus,
  Check,
  Star,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { formatINR } from '../services/pricingService';
import ProductVisual from '../components/common/ProductVisual';
import StatusBadge, { getStockBadgeVariant } from '../components/common/StatusBadge';
import ProductCard from '../components/products/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useStore();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1280px] px-4 py-20 text-center sm:px-6">
        <AlertCircle className="mx-auto h-12 w-12 text-[#6E6E73]" />
        <h1 className="mt-4 text-2xl font-semibold text-[#1D1D1F]">Product not found</h1>
        <p className="mt-2 text-sm text-[#6E6E73]">
          The product you are looking for does not exist in the simulated catalog.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
        >
          Back to catalog
        </Link>
      </div>
    );
  }

  const isOutOfStock = product.stock <= 0;
  const stockBadge = getStockBadgeVariant(product.stock, product.lowStockThreshold);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleDecrease = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrease = () => setQuantity((q) => Math.min(product.stock, q + 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    const ok = addToCart(product, quantity);
    if (ok) {
      navigate('/checkout');
    }
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      {/* Back & Breadcrumb */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-4 py-1.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <nav className="text-xs text-[#6E6E73]" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#1D1D1F]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            to={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#1D1D1F]"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#1D1D1F]">{product.name}</span>
        </nav>
      </div>

      {/* Product Showcase */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="aspect-square w-full overflow-hidden rounded-3xl border border-[#E5E5EA]">
            <ProductVisual
              image={product.image}
              alt={product.name}
              icon={product.icon}
              category={product.category}
              accentBg={product.accentBg}
              size="lg"
              className="h-full w-full"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1 text-xs font-medium text-[#6E6E73]">
              {product.category}
            </span>
            <span className="font-mono text-xs text-[#6E6E73]">{product.sku}</span>
            <StatusBadge variant={stockBadge.variant}>{stockBadge.label}</StatusBadge>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <div className="inline-flex items-center gap-1 text-sm font-medium text-[#1D1D1F] tabular-nums">
              <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
              <span>{product.rating}</span>
            </div>
            <span className="text-xs text-[#6E6E73] tabular-nums">
              ({product.reviewsCount} simulated reviews)
            </span>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-[#1D1D1F] tabular-nums">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-[#6E6E73] line-through tabular-nums">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="rounded-full bg-[#EAF7ED] px-2.5 py-0.5 text-xs font-semibold text-[#155724]">
                  Save {formatINR(product.originalPrice - product.price)}
                </span>
              </>
            )}
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#6E6E73]">{product.description}</p>

          {/* Specs */}
          {product.specs && product.specs.length > 0 && (
            <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2 text-sm text-[#1D1D1F]">
                  <Check className="h-4 w-4 shrink-0 text-[#0071E3]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Quantity & Actions */}
          <div className="mt-8 border-t border-[#E5E5EA] pt-6">
            {isOutOfStock ? (
              <div className="rounded-2xl border border-[#FCEBEC] bg-[#FCEBEC]/60 p-4 text-sm text-[#9E1C28]">
                This item is currently out of simulated stock. You can restock it anytime from the{' '}
                <Link to="/admin/inventory" className="font-semibold underline">
                  Admin Inventory
                </Link>{' '}
                page.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-[#1D1D1F]">Quantity</span>
                  <div className="inline-flex items-center rounded-full border border-[#D2D2D7] bg-[#F5F5F7] p-1">
                    <button
                      type="button"
                      onClick={handleDecrease}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-white disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={handleIncrease}
                      disabled={quantity >= product.stock}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 items-center justify-center rounded-full text-[#1D1D1F] transition-colors hover:bg-white disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="text-xs text-[#6E6E73] tabular-nums">
                    {product.stock} available in stock
                  </span>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0071E3] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-6 py-3.5 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
                  >
                    <Zap className="h-4 w-4 text-[#0071E3]" />
                    <span>Buy now</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 border-t border-[#E5E5EA] pt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            Related in {product.category}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
