import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import ProductVisual from '../common/ProductVisual';
import { formatINR } from '../../services/pricingService';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= (product.lowStockThreshold ?? 5);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5E5EA] bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
      <div>
        <Link to={`/products/${product.id}`} className="block">
          <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-xl">
            <ProductVisual
              image={product.image}
              alt={product.name}
              icon={product.icon}
              category={product.category}
              accentBg={product.accentBg}
              size="md"
              className="h-full w-full"
            />
            {product.isNewArrival && !isOutOfStock && (
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#0071E3] shadow-xs backdrop-blur-xs">
                New
              </span>
            )}
            {isOutOfStock && (
              <span className="absolute left-3 top-3 rounded-full bg-[#FCEBEC] px-2.5 py-0.5 text-[11px] font-semibold text-[#9E1C28]">
                Out of stock
              </span>
            )}
          </div>
        </Link>

        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#6E6E73]">{product.category}</p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6E6E73] tabular-nums">
            <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
            {product.rating}
          </span>
        </div>

        <Link to={`/products/${product.id}`} className="mt-1 block">
          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#1D1D1F] transition-colors group-hover:text-[#0071E3]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2.5 flex items-baseline gap-2">
          <span className="text-base font-semibold text-[#1D1D1F] tabular-nums">
            {formatINR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-[#6E6E73] line-through tabular-nums">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </div>

      <footer className="mt-4 flex items-center justify-between gap-2 border-t border-[#E5E5EA] pt-3">
        <span
          className={`text-xs font-medium ${
            isOutOfStock
              ? 'text-[#DC3545]'
              : isLowStock
              ? 'text-[#B36205]'
              : 'text-[#218838]'
          }`}
        >
          {isOutOfStock
            ? 'Out of stock'
            : isLowStock
            ? `Only ${product.stock} left`
            : 'In stock'}
        </span>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() => addToCart(product, 1)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0071E3] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#005CBB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>{isOutOfStock ? 'Unavailable' : 'Add to cart'}</span>
        </button>
      </footer>
    </article>
  );
}
