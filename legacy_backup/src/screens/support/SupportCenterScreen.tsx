import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Headphones, MessageSquare, Phone, Store, Sparkles, Wallet, Flag, ChevronRight } from 'lucide-react';

export const SupportCenterScreen: React.FC = () => {
  const { goBack, navigateTo } = useAppState();

  return (
    <div className="min-h-full bg-slate-50 pb-12 p-6 flex flex-col justify-between text-slate-900">
      <div>
        {/* Top Header */}
        <div className="flex items-center mb-6 pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-extrabold text-slate-900 ml-4">
            Support Center
          </h1>
        </div>

        {/* Need Assistance Hero Card */}
        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center mb-6 relative overflow-hidden">
          {/* Soft background glow */}
          <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-50 rounded-full blur-xl pointer-events-none" />

          <div className="w-16 h-16 rounded-full bg-emerald-50 text-[#134e36] flex items-center justify-center mb-3">
            <Headphones className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-black text-slate-900 mb-2">
            Need Assistance?
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mb-6">
            Our dedicated team is ready to help you grow your farm with AI and better market access.
          </p>

          <div className="w-full space-y-3">
            <button
              onClick={() => navigateTo('chat')}
              className="w-full bg-[#134e36] hover:bg-[#0f3e2b] text-white py-3.5 rounded-2xl font-bold text-xs shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open Live Chat</span>
            </button>

            <button
              onClick={() => alert('Dialing Farmers AI toll free line: 0800-720-333')}
              className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-[#134e36] py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call Toll Free</span>
            </button>
          </div>
        </div>

        {/* Popular Topics */}
        <div className="space-y-3 mb-6">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block px-1">
            POPULAR TOPICS
          </span>

          {/* Topic 1 */}
          <div
            onClick={() => navigateTo('listing_step_1')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm text-slate-900">
                Selling on Marketplace
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>

          {/* Topic 2 */}
          <div
            onClick={() => navigateTo('camera_scan')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-800 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm text-slate-900">
                Crop Disease Diagnostics
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>

          {/* Topic 3 */}
          <div
            onClick={() => alert('M-PESA withdrawals: Payouts processed within 15 minutes of buyer delivery confirmation.')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <Wallet className="w-5 h-5" />
              </div>
              <span className="font-bold text-sm text-slate-900">
                Withdrawals & Payments
              </span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </div>
        </div>

        {/* Report Technical Problem */}
        <button
          onClick={() => alert('Technical issue report submitted with app logs.')}
          className="w-full bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 py-3.5 rounded-3xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm"
        >
          <Flag className="w-4 h-4 fill-current" />
          <span>Report a Technical Problem</span>
        </button>
      </div>

      {/* Version Footer */}
      <div className="text-center pt-8">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
          FARMERS AI SUPPORT HUB V2.4
        </span>
      </div>
    </div>
  );
};
