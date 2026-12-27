import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ShieldAlert, UserCheck, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    const res = login(email, password);
    if (!res.success) {
      setError(res.error);
      return;
    }
    navigate(res.user.role === 'admin' ? '/admin' : from);
  };

  const handleDemo = (role) => {
    const user = demoLogin(role);
    if (user) {
      navigate(role === 'admin' ? '/admin' : from);
    }
  };

  return (
    <div className="mx-auto flex max-w-[1280px] items-center justify-center px-4 py-14 sm:px-6">
      <div className="w-full max-w-md rounded-3xl border border-[#E5E5EA] bg-white p-8 shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
        <div className="text-center">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1D1D1F] text-lg font-bold text-white">
            J
          </span>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            Sign in to JACART
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Access your simulated customer profile or admin console
          </p>
        </div>

        {/* Academic Simulation Notice */}
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#ECF0FF] bg-[#ECF0FF]/60 p-3.5 text-xs text-[#00458F]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3]" />
          <p>
            <strong>Simulated Authentication:</strong> Credentials are stored only in your
            browser&apos;s LocalStorage for academic demonstration. Do not enter real passwords.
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
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Email address</span>
            <div className="relative flex items-center">
              <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E6E73]" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav.sharma@jacart.in"
                className="w-full rounded-xl border border-[#D2D2D7] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Password</span>
            <div className="relative flex items-center">
              <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E6E73]" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full rounded-xl border border-[#D2D2D7] bg-white py-2.5 pl-10 pr-10 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 text-[#6E6E73] hover:text-[#1D1D1F]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-[#0071E3] py-3 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
          >
            Sign in
          </button>
        </form>

        {/* One-Click Demo Access */}
        <div className="mt-6 border-t border-[#E5E5EA] pt-5">
          <p className="mb-3 text-center text-xs font-medium text-[#6E6E73]">
            Quick Presentation Access (No Credentials Required)
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleDemo('customer')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
            >
              <UserCheck className="h-3.5 w-3.5 text-[#0071E3]" />
              <span>Demo Customer</span>
            </button>
            <button
              type="button"
              onClick={() => handleDemo('admin')}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#0071E3]" />
              <span>Demo Admin</span>
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[#6E6E73]">
          New to JACART?{' '}
          <Link to="/register" className="font-medium text-[#0071E3] hover:underline">
            Create simulated account
          </Link>
        </p>
      </div>
    </div>
  );
}
