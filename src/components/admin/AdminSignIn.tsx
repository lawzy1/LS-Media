import React, { useState } from 'react';
import { useMockStore } from '../../data/mockStore';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

export const AdminSignIn: React.FC = () => {
  const { adminSignIn, setCurrentRoute } = useMockStore();
  const [email, setEmail] = useState('thomas@ls-media.es');
  const [password, setPassword] = useState('••••••••••••');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your administrator email address.');
      return;
    }
    setLoading(true);
    setError(null);
    setTimeout(() => {
      adminSignIn(email, password);
      setLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <button
          type="button"
          onClick={() => setCurrentRoute('/')}
          className="inline-flex items-end gap-2 cursor-pointer group mb-6"
        >
          <img
            src="/logo.svg"
            alt="LS Media"
            className="h-8 w-auto object-contain translate-y-0.5"
          />
          <span className="font-['Citrica',sans-serif] font-bold text-[22px] tracking-[0.12em] text-[#253331] leading-none mb-0.5">
            LS MEDIA
          </span>
        </button>

        <h1 className="font-['Josefin_Sans',sans-serif] text-[28px] font-semibold tracking-tight text-[#253331]">
          Admin Workspace
        </h1>
        <p className="mt-2 text-sm text-[#5E6461]">
          Secure portal for managing customer inquiries and website statistics.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-8 px-6 sm:px-10 border border-[#E4DED5] rounded-[10px] shadow-2xs">
          {error && (
            <div className="mb-5 p-3 rounded-[6px] bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5"
              >
                Admin Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8A908D]">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@ls-media.com"
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF8F4] border border-[#E4DED5] rounded-[8px] text-[14px] text-[#253331] placeholder-[#8A908D] focus:outline-hidden focus:border-[#253331] focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[12px] font-semibold uppercase tracking-wider text-[#253331] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8A908D]">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#FAF8F4] border border-[#E4DED5] rounded-[8px] text-[14px] text-[#253331] placeholder-[#8A908D] focus:outline-hidden focus:border-[#253331] focus:bg-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-[#253331] hover:bg-[#1D2826] text-white text-[14px] font-semibold rounded-[8px] transition-colors cursor-pointer shadow-xs flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying credentials...</span>
                </>
              ) : (
                <>
                  <span>Sign in to workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Sign-In Options */}
          <div className="mt-6 pt-5 border-t border-[#E4DED5]">
            <p className="text-[11px] font-semibold text-[#8A908D] uppercase tracking-wider mb-2.5 text-center">
              Quick access profiles
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmail('thomas@ls-media.es');
                  adminSignIn('thomas@ls-media.es');
                }}
                className="p-2.5 text-left border border-[#E4DED5] hover:border-[#253331] hover:bg-[#FAF8F4] rounded-[6px] transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#253331]">Thomas</p>
                <p className="text-[11px] text-[#5E6461] truncate">Co-Founder & Business Director</p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setEmail('lin@ls-media.com');
                  adminSignIn('lin@ls-media.com');
                }}
                className="p-2.5 text-left border border-[#E4DED5] hover:border-[#253331] hover:bg-[#FAF8F4] rounded-[6px] transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#253331]">Lin</p>
                <p className="text-[11px] text-[#5E6461] truncate">Co-Founder & Head of Creative team</p>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setCurrentRoute('/')}
            className="text-xs text-[#5E6461] hover:text-[#253331] transition-colors cursor-pointer"
          >
            &larr; Return to LS Media public website
          </button>
        </div>
      </div>
    </div>
  );
};
