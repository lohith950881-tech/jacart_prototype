import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ onOpenDemoGuide }) {
  const { itemCount } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
    setMobileOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[#0071E3]' : 'text-[#1D1D1F]/80 hover:text-[#1D1D1F]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5EA] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand + Demo pill */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5 focus:outline-none">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D1D1F] text-sm font-bold text-white">
              J
            </span>
            <span className="text-lg font-bold tracking-tight text-[#1D1D1F]">JACART</span>
          </Link>
          <button
            type="button"
            onClick={onOpenDemoGuide}
            title="View interactive demo walkthrough"
            className="hidden items-center gap-1.5 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6E73] transition-colors hover:border-[#0071E3]/40 hover:text-[#0071E3] lg:inline-flex"
          >
            <Sparkles className="h-3 w-3 text-[#0071E3]" />
            <span>Prototype Demo – Simulated Data</span>
          </button>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Store
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            Orders
          </NavLink>
          <NavLink to="/admin" className={navLinkClass}>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0071E3]" />
              Admin
            </span>
          </NavLink>
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-2.5">
          <form onSubmit={handleSearch} className="relative hidden sm:block">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              aria-label="Search catalog"
              className="w-44 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] py-1.5 pl-9 pr-4 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] transition-all focus:w-60 focus:border-[#0071E3] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 lg:w-56"
            />
          </form>

          <Link
            to="/cart"
            aria-label={`Shopping bag with ${itemCount} items`}
            className="relative inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            {itemCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#0071E3] px-1.5 text-[11px] font-semibold text-white tabular-nums">
                {itemCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="hidden items-center gap-1 sm:flex">
              <Link
                to={isAdmin ? '/admin' : '/profile'}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-3 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
              >
                <User className="h-3.5 w-3.5 text-[#0071E3]" />
                <span className="max-w-[100px] truncate">{user.name.split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6E6E73] transition-colors hover:bg-[#F5F5F7] hover:text-[#DC3545]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-full bg-[#0071E3] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#005CBB] sm:inline-flex"
            >
              Sign in
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-[#F5F5F7] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5EA] bg-white px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="relative mb-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search headphones, rice, desk lamps..."
              className="w-full rounded-full border border-[#E5E5EA] bg-[#F5F5F7] py-2 pl-10 pr-4 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:bg-white focus:outline-none"
            />
          </form>

          <nav className="flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Home
            </Link>
            <Link
              to="/products"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Store & Catalog
            </Link>
            <Link
              to="/orders"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              My Orders
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              Customer Profile
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#0071E3] hover:bg-[#ECF0FF]"
            >
              Admin Dashboard
            </Link>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="mt-1 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#DC3545] hover:bg-[#FCEBEC]"
              >
                Sign out ({user.name})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="mt-1 rounded-full bg-[#0071E3] px-4 py-2 text-center text-sm font-medium text-white"
              >
                Sign in / Demo Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
