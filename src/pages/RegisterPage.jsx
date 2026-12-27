import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const { refreshUsers } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) return setError('Full name is required.');
    if (!form.email.trim() || !form.email.includes('@')) {
      return setError('Enter a valid email address.');
    }
    if (!form.phone.trim() || form.phone.trim().length < 10) {
      return setError('Enter a valid 10-digit phone number.');
    }
    if (!form.address.trim()) return setError('Delivery address is required.');
    if (!form.password || form.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match.');
    }

    const res = register(form);
    if (!res.success) {
      return setError(res.error);
    }
    refreshUsers();
    navigate('/profile');
  };

  return (
    <div className="mx-auto flex max-w-[1280px] items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full max-w-lg rounded-3xl border border-[#E5E5EA] bg-white p-8 shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
        <div className="text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            Create JACART Account
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Register a simulated customer profile in browser LocalStorage
          </p>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#ECF0FF] bg-[#ECF0FF]/60 p-3.5 text-xs text-[#00458F]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
          <p>
            <strong>Prototype Notice:</strong> This registration is simulated locally for academic
            evaluation and is not secure production authentication.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-[#FCEBEC] bg-[#FCEBEC] px-4 py-2.5 text-xs font-medium text-[#9E1C28]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#1D1D1F]">Full name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Aarav Sharma"
                className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#1D1D1F]">Phone number</span>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Email address</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.in"
              className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Delivery address</span>
            <textarea
              name="address"
              rows={2}
              value={form.address}
              onChange={handleChange}
              placeholder="House/Flat No, Street, City, State - PIN"
              className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#1D1D1F]">Password</span>
              <div className="relative flex items-center">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 6 characters"
                  className="w-full rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 pr-10 text-sm focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 text-[#6E6E73]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#1D1D1F]">Confirm password</span>
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-[#0071E3] py-3 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
          >
            Create simulated account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6E6E73]">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-[#0071E3] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
