import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, PackageSearch } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import SkeletonCard from '../components/common/SkeletonCard';

const PRICE_RANGES = [
  { id: 'all', label: 'All prices', min: 0, max: Infinity },
  { id: 'under-500', label: 'Under ₹500', min: 0, max: 499 },
  { id: '500-1500', label: '₹500 – ₹1,500', min: 500, max: 1500 },
  { id: '1500-3000', label: '₹1,500 – ₹3,000', min: 1500, max: 3000 },
  { id: 'above-3000', label: 'Above ₹3,000', min: 3001, max: Infinity },
];

export default function ProductsPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urlCat = searchParams.get('category');
    const urlQ = searchParams.get('q');
    if (urlCat && CATEGORIES.includes(urlCat)) setCategory(urlCat);
    else if (!urlCat) setCategory('All');
    if (urlQ !== null) setQuery(urlQ);
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 250);
    return () => clearTimeout(timer);
  }, []);

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0];
    const q = query.trim().toLowerCase();

    const list = products.filter((p) => {
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      const matchesCategory = category === 'All' || p.category === category;
      const matchesPrice = p.price >= range.min && p.price <= range.max;
      return matchesQuery && matchesCategory && matchesPrice;
    });

    switch (sortBy) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'name-asc':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return [...list].sort((a, b) => b.name.localeCompare(a.name));
      default:
        return list;
    }
  }, [products, query, category, priceRange, sortBy]);

  const clearFilters = () => {
    setQuery('');
    setCategory('All');
    setPriceRange('all');
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilters = query !== '' || category !== 'All' || priceRange !== 'all';

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5EA] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">
            Store & Catalog
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Showing <span className="font-medium text-[#1D1D1F] tabular-nums">{filteredProducts.length}</span> of{' '}
            <span className="tabular-nums">{products.length}</span> simulated products
          </p>
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product name or SKU..."
              aria-label="Search products"
              className="w-full rounded-full border border-[#E5E5EA] bg-[#F5F5F7] py-2 pl-10 pr-4 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 sm:w-64"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#6E6E73]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills & Price Range */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                if (cat === 'All') searchParams.delete('category');
                else searchParams.set('category', cat);
                setSearchParams(searchParams);
              }}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-[#1D1D1F] text-white'
                  : 'border border-[#E5E5EA] bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setPriceRange(range.id)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                priceRange === range.id
                  ? 'bg-[#0071E3] text-white'
                  : 'border border-[#E5E5EA] bg-white text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              {range.label}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-[#DC3545] hover:bg-[#FCEBEC]"
            >
              <RotateCcw className="h-3 w-3" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7]/60 px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#6E6E73] shadow-xs">
            <PackageSearch className="h-8 w-8" />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-[#1D1D1F]">No products found</h2>
          <p className="mt-1.5 max-w-md text-sm text-[#6E6E73]">
            We couldn&apos;t find any products matching your current search or filter criteria.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
