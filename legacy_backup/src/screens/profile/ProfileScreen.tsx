import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Settings, Camera, Star, Award, User, Wallet, Shield, HelpCircle, LogOut, ChevronRight, Repeat } from 'lucide-react';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const ProfileScreen: React.FC = () => {
  const { navigateTo, profile, userRole, setUserRole } = useAppState();

  return (
    <div className="min-h-full bg-slate-50 pb-24 text-slate-900">
      {/* Curved Dark Green Header */}
      <div className="bg-[#134e36] text-white pt-6 pb-14 px-6 rounded-b-[40px] shadow-lg relative">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-black text-white tracking-tight">
            Profile
          </h1>
          <button
            onClick={() => navigateTo('edit_profile')}
            className="w-10 h-10 rounded-2xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white active:scale-95 transition-all"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {/* Center Avatar & Info */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-3">
            <div className="w-24 h-24 rounded-3xl p-1 bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-xl overflow-hidden">
              <img
                src={profile.avatar || '/assets/profile_samuel.png'}
                alt={profile.name}
                className="w-full h-full object-cover rounded-[22px]"
              />
            </div>
            <button
              onClick={() => navigateTo('edit_profile')}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#c2410c] text-white flex items-center justify-center shadow-md border-2 border-[#134e36]"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-2xl font-black text-white">
            {profile.name}
          </h2>
          <p className="text-xs text-emerald-200 mt-0.5 font-medium">
            Verified Farmer • {profile.location}
          </p>

          {/* Badges */}
          <div className="flex items-center gap-2 mt-3">
            <span className="bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-white border border-white/10">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{profile.rating} Rating</span>
            </span>

            <span className="bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-white border border-white/10">
              <Award className="w-3 h-3 text-emerald-300" />
              <span>Elite Seller</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating 3-Metric Card */}
      <div className="px-6 -mt-8 relative z-10 mb-6">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/5 p-4 border border-slate-100 flex justify-between divide-x divide-slate-100 text-center">
          <div className="flex-1 px-2">
            <span className="text-xl font-black text-slate-900 block">
              {profile.salesCount}+
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              SALES
            </span>
          </div>

          <div className="flex-1 px-2">
            <span className="text-xl font-black text-slate-900 block">
              {profile.farmSize}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ACRES
            </span>
          </div>

          <div className="flex-1 px-2">
            <span className="text-xl font-black text-slate-900 block">
              24
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              SCANS
            </span>
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Section: Account Management */}
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3 px-1">
            ACCOUNT MANAGEMENT
          </span>

          <div className="space-y-2.5">
            {/* Active Mode Switcher */}
            <div
              onClick={() => {
                const nextRole = userRole === 'farmer' ? 'buyer' : 'farmer';
                setUserRole(nextRole);
                if (nextRole === 'buyer') {
                  navigateTo('marketplace');
                } else {
                  navigateTo('home');
                }
              }}
              className="bg-white rounded-3xl p-4 shadow-sm border border-emerald-200/80 flex items-center justify-between cursor-pointer hover:border-emerald-400 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#0d4529] flex items-center justify-center">
                  <Repeat className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Mode: {userRole === 'farmer' ? '🌾 Farmer / Producer' : '🛒 Buyer / Trader'}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Tap to switch to {userRole === 'farmer' ? 'Buyer Marketplace' : 'Farmer Dashboard'}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>

            {/* Edit Profile */}
            <div
              onClick={() => navigateTo('edit_profile')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Edit Profile
                  </h4>
                  <p className="text-xs text-slate-400">
                    Personal info, photo, location
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>

            {/* Financials & Wallet */}
            <div
              onClick={() => alert(`Wallet Balance: Ksh ${profile.balanceKsh.toLocaleString()}. M-PESA automated payouts active.`)}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Financials & Wallet
                  </h4>
                  <p className="text-xs text-slate-400">
                    Ksh {profile.balanceKsh.toLocaleString()}.00 balance
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>

            {/* Security & Privacy */}
            <div
              onClick={() => navigateTo('market_safety')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-sky-50 text-sky-800 flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Security & Privacy
                  </h4>
                  <p className="text-xs text-slate-400">
                    PIN, Bio-metrics, visibility
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Section: Support & Legal */}
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3 px-1">
            SUPPORT & LEGAL
          </span>

          <div className="space-y-2.5">
            <div
              onClick={() => navigateTo('help_safety')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Help & Support
                  </h4>
                  <p className="text-xs text-slate-400">
                    FAQs, chat with support
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>

            {/* Support Center */}
            <div
              onClick={() => navigateTo('support_center')}
              className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer hover:border-emerald-200 transition-all active:scale-[0.99]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-800 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Support Center & FAQs
                  </h4>
                  <p className="text-xs text-slate-400">
                    Resolution hub & contact lines
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </div>

            {/* All 23 Design Screens Directory */}
            <div className="bg-slate-100 rounded-3xl p-4 border border-slate-200/80">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  All 23 Design Screens
                </span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Interactive
                </span>
              </div>
              <p className="text-xs text-slate-500 mb-3">
                Tap any screen to jump directly for testing or presentation:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <button
                  onClick={() => navigateTo('language_select')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  1. Language Select
                </button>
                <button
                  onClick={() => navigateTo('role_select')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  2. Role Selection
                </button>
                <button
                  onClick={() => navigateTo('phone_verify')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  3. Phone OTP
                </button>
                <button
                  onClick={() => navigateTo('farm_profile')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  4. Farm Profile
                </button>
                <button
                  onClick={() => navigateTo('home')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  5. Farmer Home
                </button>
                <button
                  onClick={() => navigateTo('smart_advisory')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  6. Weather & Soil
                </button>
                <button
                  onClick={() => navigateTo('camera_scan')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  7. Disease Scanner
                </button>
                <button
                  onClick={() => navigateTo('diagnosis_result')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  8. Diagnosis Result
                </button>
                <button
                  onClick={() => navigateTo('scan_history')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  9. Scan History
                </button>
                <button
                  onClick={() => navigateTo('marketplace')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  10. Marketplace
                </button>
                <button
                  onClick={() => navigateTo('produce_detail')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  11. Produce Detail
                </button>
                <button
                  onClick={() => navigateTo('seller_dashboard')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  12. Seller Store
                </button>
                <button
                  onClick={() => navigateTo('listing_step_1')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  13. Listing Crop
                </button>
                <button
                  onClick={() => navigateTo('listing_step_2')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  14. Listing Quantity
                </button>
                <button
                  onClick={() => navigateTo('listing_step_3')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  15. Listing Price
                </button>
                <button
                  onClick={() => navigateTo('listing_step_4')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  16. Listing Location
                </button>
                <button
                  onClick={() => navigateTo('listing_step_5')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  17. Listing Review
                </button>
                <button
                  onClick={() => navigateTo('chat')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  18. Kilimo AI Chat
                </button>
                <button
                  onClick={() => navigateTo('edit_profile')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  19. Edit Profile
                </button>
                <button
                  onClick={() => navigateTo('help_safety')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  20. Help & Safety
                </button>
                <button
                  onClick={() => navigateTo('market_safety')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  21. Market Safety
                </button>
                <button
                  onClick={() => navigateTo('support_center')}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-left hover:border-emerald-500 hover:text-emerald-800 transition-all truncate"
                >
                  22. Support Center
                </button>
              </div>
            </div>

            {/* Restart Onboarding Tour */}
            <button
              onClick={() => navigateTo('language_select')}
              className="w-full bg-emerald-50/80 border border-emerald-200 text-[#0d4529] hover:bg-emerald-100 p-4 rounded-3xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>Restart Full Onboarding Journey</span>
            </button>

            {/* Sign Out Button */}
            <button
              onClick={() => navigateTo('language_select')}
              className="w-full bg-rose-50/70 border border-rose-100 text-rose-700 hover:bg-rose-100 p-4 rounded-3xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
