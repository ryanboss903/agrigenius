import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Sprout, Store } from 'lucide-react';

export const RoleSelectScreen: React.FC = () => {
  const { navigateTo, userRole, setUserRole } = useAppState();
  const [selectedRole, setSelectedRole] = useState<'farmer' | 'buyer'>(userRole);

  const handleContinue = () => {
    setUserRole(selectedRole);
    navigateTo('phone_verify');
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col justify-between relative overflow-hidden">
      {/* Hero Image Section */}
      <div className="relative w-full h-80 overflow-hidden">
        <img
          src="/assets/welcome_farmer.png"
          alt="Kenyan Farmer"
          className="w-full h-full object-cover object-top"
        />
        {/* Soft bottom gradient to blend image into white card */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-slate-50" />

        {/* Top Floating Badge */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2">
          <div className="bg-white/90 backdrop-blur-md px-5 py-2 rounded-2xl shadow-lg flex items-center gap-2 border border-white/60">
            <Sprout className="w-5 h-5 text-emerald-800" strokeWidth={2.5} />
            <span className="font-bold text-slate-900 text-sm">Farmers AI</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-6 flex-1 flex flex-col justify-between -mt-6 z-10">
        <div>
          {/* Headline */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Grow smarter <br />
              with <span className="text-[#134e36]">AI.</span>
            </h1>
            <p className="text-slate-500 text-sm mt-3 px-3 leading-relaxed">
              Join Kenya's leading platform for precision farming and direct market access.
            </p>
          </div>

          {/* Role Cards */}
          <div className="space-y-3 mb-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center mb-2">
              CHOOSE YOUR JOURNEY
            </p>

            {/* Farmer Card */}
            <button
              onClick={() => setSelectedRole('farmer')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 text-left active:scale-[0.99] ${
                selectedRole === 'farmer'
                  ? 'border-emerald-700 bg-white shadow-md ring-1 ring-emerald-600/30'
                  : 'border-slate-100 bg-white hover:border-slate-200'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0">
                <Sprout className="w-6 h-6 text-emerald-800" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 text-base">I am a Farmer</h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  Boost yield with AI insights & soil data.
                </p>
              </div>
            </button>

            {/* Buyer Card */}
            <button
              onClick={() => setSelectedRole('buyer')}
              className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 text-left active:scale-[0.99] ${
                selectedRole === 'buyer'
                  ? 'border-emerald-700 bg-white shadow-md ring-1 ring-emerald-600/30'
                  : 'border-slate-100 bg-white hover:border-slate-200'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0">
                <Store className="w-6 h-6 text-amber-700" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 text-base">I am a Buyer</h3>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  Source fresh produce directly from farms.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="pb-6 space-y-3">
          <button
            onClick={handleContinue}
            className="w-full bg-[#134e36] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 hover:bg-[#0f3e2b] active:scale-[0.99] transition-all"
          >
            Create Account
          </button>

          <div className="text-center text-xs text-slate-500">
            Already have an account?{' '}
            <button
              onClick={() => navigateTo('phone_verify')}
              className="font-bold text-[#134e36] hover:underline"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
