import React, { useState } from 'react';
import { useAppState, type ScreenId } from '../../context/AppStateContext';
import { Layers, ChevronDown, ChevronUp, Smartphone, Maximize2, Globe, Check } from 'lucide-react';

interface ScreenMeta {
  id: ScreenId;
  name: string;
  category: string;
  screenNumber: number;
  screenFile: string;
}

const SCREENS: ScreenMeta[] = [
  // Onboarding
  { id: 'language_select', name: 'Language Selection', category: 'Onboarding', screenNumber: 6, screenFile: 'Pasted image (6).png' },
  { id: 'role_select', name: 'Role Choice (Farmer/Buyer)', category: 'Onboarding', screenNumber: 2, screenFile: 'Pasted image (2).png' },
  { id: 'phone_verify', name: 'Phone Number & OTP', category: 'Onboarding', screenNumber: 7, screenFile: 'Pasted image (7).png' },
  { id: 'farm_profile', name: 'Build Farm Profile', category: 'Onboarding', screenNumber: 8, screenFile: 'Pasted image (8).png' },

  // Farmer Core
  { id: 'home', name: 'Farmer Dashboard', category: 'Farmer Home', screenNumber: 3, screenFile: 'Pasted image (3).png' },
  { id: 'smart_advisory', name: 'Smart Weather & Soil Advisory', category: 'Farmer Home', screenNumber: 20, screenFile: 'Pasted image (20).png' },

  // Scanner & Disease
  { id: 'camera_scan', name: 'Crop Disease Scanner', category: 'Disease AI', screenNumber: 5, screenFile: 'Pasted image (5).png' },
  { id: 'diagnosis_result', name: 'Diagnosis Result (MLN Alert)', category: 'Disease AI', screenNumber: 18, screenFile: 'Pasted image (18).png' },
  { id: 'scan_history', name: 'Scan History', category: 'Disease AI', screenNumber: 17, screenFile: 'Pasted image (17).png' },

  // Marketplace & Buyer
  { id: 'marketplace', name: 'Produce Marketplace', category: 'Marketplace', screenNumber: 1, screenFile: 'Pasted image.png' },
  { id: 'produce_detail', name: 'Produce Details (Buyer View)', category: 'Marketplace', screenNumber: 15, screenFile: 'Pasted image (15).png' },
  { id: 'seller_dashboard', name: 'Seller Store Dashboard', category: 'Marketplace', screenNumber: 4, screenFile: 'Pasted image (4).png' },

  // 5-Step Listing Wizard
  { id: 'listing_step_1', name: 'Listing 1: Crop Selection', category: 'Listing Wizard', screenNumber: 10, screenFile: 'Pasted image (10).png' },
  { id: 'listing_step_2', name: 'Listing 2: Quantity & Units', category: 'Listing Wizard', screenNumber: 11, screenFile: 'Pasted image (11).png' },
  { id: 'listing_step_3', name: 'Listing 3: Pricing Benchmark', category: 'Listing Wizard', screenNumber: 12, screenFile: 'Pasted image (12).png' },
  { id: 'listing_step_4', name: 'Listing 4: Pickup Location', category: 'Listing Wizard', screenNumber: 13, screenFile: 'Pasted image (13).png' },
  { id: 'listing_step_5', name: 'Listing 5: Review & Post', category: 'Listing Wizard', screenNumber: 14, screenFile: 'Pasted image (14).png' },

  // AI Assistant
  { id: 'chat', name: 'Kilimo Expert AI Chat', category: 'AI Assistant', screenNumber: 21, screenFile: 'Pasted image (21).png' },

  // Profile & Settings
  { id: 'profile', name: 'Farmer Profile', category: 'Profile', screenNumber: 19, screenFile: 'Pasted image (19).png' },
  { id: 'edit_profile', name: 'Edit Profile', category: 'Profile', screenNumber: 22, screenFile: 'Pasted image (22).png' },

  // Help & Support
  { id: 'help_safety', name: 'Help & Safety', category: 'Support & Safety', screenNumber: 9, screenFile: 'Pasted image (9).png' },
  { id: 'market_safety', name: 'Market Safety & Blocked Users', category: 'Support & Safety', screenNumber: 16, screenFile: 'Pasted image (16).png' },
  { id: 'support_center', name: 'Support Center Hub', category: 'Support & Safety', screenNumber: 23, screenFile: 'Pasted image (23).png' },
];

interface ScreenSwitcherProps {
  isFramed: boolean;
  setIsFramed: (val: boolean) => void;
}

export const ScreenSwitcher: React.FC<ScreenSwitcherProps> = ({ isFramed, setIsFramed }) => {
  const { currentScreen, navigateTo, userRole, setUserRole, language, setLanguage } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Onboarding', 'Farmer Home', 'Disease AI', 'Marketplace', 'Listing Wizard', 'AI Assistant', 'Profile', 'Support & Safety'];

  const filteredScreens = selectedCategory === 'All' 
    ? SCREENS 
    : SCREENS.filter(s => s.category === selectedCategory);

  const currentMeta = SCREENS.find(s => s.id === currentScreen) || SCREENS[0];

  return (
    <div className="fixed top-3 right-3 z-50 flex flex-col items-end">
      {/* Mini Bar */}
      <div className="flex items-center gap-2 bg-slate-900/90 backdrop-blur-md text-white border border-slate-700/80 px-3 py-1.5 rounded-full shadow-2xl text-xs">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-1.5 font-medium hover:text-emerald-400 transition-colors"
        >
          <Layers className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline text-slate-400">Screen {currentMeta.screenNumber}:</span>
          <span className="font-semibold text-emerald-300 max-w-[140px] truncate">{currentMeta.name}</span>
          {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <span className="w-px h-3 bg-slate-700 mx-0.5" />

        {/* Role toggle */}
        <button
          onClick={() => setUserRole(userRole === 'farmer' ? 'buyer' : 'farmer')}
          className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
            userRole === 'farmer' ? 'bg-emerald-800 text-emerald-200' : 'bg-amber-800 text-amber-200'
          }`}
          title="Switch User Mode"
        >
          {userRole === 'farmer' ? '🌾 Farmer' : '🛒 Buyer'}
        </button>

        {/* Frame Toggle */}
        <button
          onClick={() => setIsFramed(!isFramed)}
          className="p-1 rounded hover:bg-slate-800 text-slate-300 transition-colors"
          title={isFramed ? 'Switch to responsive view' : 'Switch to mobile frame'}
        >
          {isFramed ? <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> : <Maximize2 className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Screen Drawer */}
      {isOpen && (
        <div className="mt-2 w-80 sm:w-96 max-h-[80vh] overflow-hidden flex flex-col bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl p-3 text-slate-200 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-emerald-400" />
                All 23 Design Screens
              </h3>
              <p className="text-[11px] text-slate-400">Direct 1:1 match to Figma design screens</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800"
            >
              Close
            </button>
          </div>

          {/* Quick Filters */}
          <div className="flex gap-1 overflow-x-auto py-2 no-scrollbar border-b border-slate-800 text-[11px]">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCategory(c)}
                className={`px-2 py-1 rounded-md whitespace-nowrap transition-colors ${
                  selectedCategory === c ? 'bg-emerald-600 text-white font-medium' : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Screens Grid */}
          <div className="overflow-y-auto flex-1 space-y-1 py-2 pr-1">
            {filteredScreens.map((s) => {
              const isActive = s.id === currentScreen;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    navigateTo(s.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-all ${
                    isActive
                      ? 'bg-emerald-600/30 border border-emerald-500/50 text-white'
                      : 'hover:bg-slate-800/80 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-800 text-[11px] font-bold flex items-center justify-center text-emerald-400">
                      {s.screenNumber}
                    </span>
                    <div>
                      <div className="text-xs font-semibold">{s.name}</div>
                      <div className="text-[10px] text-slate-400">{s.category} · {s.screenFile}</div>
                    </div>
                  </div>
                  {isActive && <Check className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          {/* Bottom Bar: Language & Reset */}
          <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              <span>Language:</span>
              <button
                onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
                className="text-emerald-400 font-semibold hover:underline"
              >
                {language === 'en' ? 'English' : 'Kiswahili'}
              </button>
            </div>
            <button
              onClick={() => {
                navigateTo('language_select');
                setIsOpen(false);
              }}
              className="text-emerald-400 hover:text-emerald-300 font-medium"
            >
              Start Tour from Screen 1
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
