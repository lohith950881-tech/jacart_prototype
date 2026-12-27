import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Factory, Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProducerLoginPage() {
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (!res.success) {
      setError(res.error);
      return;
    }
    if (res.user.role !== 'producer') {
      setError('This portal is restricted to Producer / Supplier accounts.');
      return;
    }
    navigate('/producer');
  };

  const handleDemoProducer = () => {
    const producer = demoLogin('producer');
    if (producer) navigate('/producer');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F5F7] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#E5E5EA] bg-white p-8 shadow-[0_4px_24px_rgba(29,29,31,0.06)]">
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECF0FF] text-[#0071E3]">
            <Factory className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-[#1D1D1F]">
            JACART Producer Portal
          </h1>
          <p className="mt-1 text-sm text-[#6E6E73]">
            Supplier & manufacturer stock replenishment login
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] p-3.5 text-xs text-[#6E6E73]">
          <strong className="text-[#1D1D1F]">Simulated Producer Access:</strong> Separate from
          customer and admin logins. Demo credentials:{' '}
          <span className="font-mono text-[#1D1D1F]">producer@jacart.in</span> /{' '}
          <span className="font-mono text-[#1D1D1F]">producer123</span>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-[#FCEBEC] bg-[#FCEBEC] px-4 py-2.5 text-xs font-medium text-[#9E1C28]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Producer Email</span>
            <div className="relative flex items-center">
              <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E6E73]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="producer@jacart.in"
                className="w-full rounded-xl border border-[#D2D2D7] py-2.5 pl-10 pr-4 text-sm focus:border-[#0071E3] focus:outline-none"
              />
            </div>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Password</span>
            <div className="relative flex items-center">
              <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E6E73]" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter producer password"
                className="w-full rounded-xl border border-[#D2D2D7] py-2.5 pl-10 pr-10 text-sm focus:border-[#0071E3] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 text-[#6E6E73]"
                aria-label="Toggle password"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-[#0071E3] py-3 text-sm font-medium text-white transition-colors hover:bg-[#005CBB]"
          >
            Sign in as Producer
          </button>
        </form>

        <div className="mt-5 border-t border-[#E5E5EA] pt-5">
          <button
            type="button"
            onClick={handleDemoProducer}
            className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] py-2.5 text-xs font-medium text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
          >
            <Factory className="h-4 w-4 text-[#0071E3]" />
            <span>Quick Demo Producer Login</span>
          </button>
        </div>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Customer Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}
