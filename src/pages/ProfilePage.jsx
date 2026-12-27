import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, isAuthenticated, demoLogin, updateProfile } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    newsletter: true,
    orderUpdates: true,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        newsletter: user.preferences?.newsletter ?? true,
        orderUpdates: user.preferences?.orderUpdates ?? true,
      });
    }
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-8">
          <User className="mx-auto h-12 w-12 text-[#0071E3]" />
          <h1 className="mt-4 text-2xl font-semibold text-[#1D1D1F]">Sign in to view profile</h1>
          <p className="mt-2 text-sm text-[#6E6E73]">
            Use your simulated account or click Demo Customer Login to test profile editing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => demoLogin('customer')}
              className="rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
            >
              Demo Customer Login
            </button>
            <Link
              to="/login"
              className="rounded-full border border-[#D2D2D7] bg-white px-6 py-2.5 text-sm font-medium text-[#1D1D1F] hover:bg-[#E8E8ED]"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
      preferences: {
        ...user.preferences,
        newsletter: form.newsletter,
        orderUpdates: form.orderUpdates,
      },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#E5E5EA] pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-[#1D1D1F]">Customer Profile</h1>
        <p className="mt-1 text-sm text-[#6E6E73]">
          Manage your simulated personal information and preferences in LocalStorage.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6 rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-4 border-b border-[#E5E5EA] pb-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ECF0FF] text-xl font-bold text-[#0071E3]">
            {form.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[#1D1D1F]">{user.name}</h2>
            <p className="text-xs text-[#6E6E73]">
              Role: <span className="capitalize font-medium text-[#1D1D1F]">{user.role}</span> •
              Member since {user.joinedAt}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Full name</span>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-[#1D1D1F]">Email address</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-[#1D1D1F]">Phone number</span>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 sm:col-span-2">
            <span className="text-xs font-medium text-[#1D1D1F]">Default delivery address</span>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="rounded-xl border border-[#D2D2D7] px-3.5 py-2.5 text-sm focus:border-[#0071E3] focus:outline-none"
            />
          </label>
        </div>

        <div className="space-y-3 border-t border-[#E5E5EA] pt-5">
          <h3 className="text-sm font-semibold text-[#1D1D1F]">Preferences (Simulated)</h3>
          <label className="flex items-center gap-2.5 text-sm text-[#1D1D1F]">
            <input
              type="checkbox"
              checked={form.orderUpdates}
              onChange={(e) => setForm({ ...form, orderUpdates: e.target.checked })}
              className="h-4 w-4 rounded accent-[#0071E3]"
            />
            <span>Receive simulated order status updates</span>
          </label>
          <label className="flex items-center gap-2.5 text-sm text-[#1D1D1F]">
            <input
              type="checkbox"
              checked={form.newsletter}
              onChange={(e) => setForm({ ...form, newsletter: e.target.checked })}
              className="h-4 w-4 rounded accent-[#0071E3]"
            />
            <span>Subscribe to JACART catalog highlights</span>
          </label>
        </div>

        <div className="flex items-center justify-between pt-2">
          {saved ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#218838]">
              <CheckCircle2 className="h-4 w-4" />
              Saved to LocalStorage
            </span>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005CBB]"
          >
            <Save className="h-4 w-4" />
            <span>Save changes</span>
          </button>
        </div>
      </form>
    </div>
  );
}
