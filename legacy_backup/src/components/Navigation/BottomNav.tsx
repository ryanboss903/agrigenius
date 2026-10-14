import React from 'react';
import { Home, Store, Camera, TrendingUp, MessageSquare, User } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

interface BottomNavProps {
  activeTab?: string;
  variant?: 'home_market_chat' | 'crops_settings' | 'alerts_profile';
}

export const BottomNav: React.FC<BottomNavProps> = () => {
  const { currentScreen, navigateTo, userRole } = useAppState();

  const isHomeActive = currentScreen === 'home';
  const isMarketActive = currentScreen === 'market' || currentScreen === 'marketplace' || currentScreen === 'seller_dashboard';
  const isCameraActive = currentScreen === 'camera_scan';
  const isPricesActive = currentScreen === 'smart_advisory' || currentScreen === 'crops';
  const isChatActive = currentScreen === 'chat';
  const isProfileActive = currentScreen === 'profile';

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto w-full bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 pt-2 pb-3 z-40 shadow-lg sm:shadow-none">
      <div className="flex items-center justify-between relative">
        {/* Tab 1: Home */}
        <button
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
            isHomeActive ? 'text-emerald-900 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" strokeWidth={isHomeActive ? 2.5 : 2} />
          <span className="text-[10px] tracking-wider uppercase font-semibold">Home</span>
        </button>

        {/* Tab 2: Market */}
        <button
          onClick={() => {
            if (userRole === 'farmer') {
              navigateTo('seller_dashboard');
            } else {
              navigateTo('marketplace');
            }
          }}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
            isMarketActive ? 'text-emerald-900 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Store className="w-5 h-5 mb-0.5" strokeWidth={isMarketActive ? 2.5 : 2} />
          <span className="text-[10px] tracking-wider uppercase font-semibold">Market</span>
        </button>

        {/* Tab 3: Center Camera FAB */}
        <div className="flex-1 flex justify-center -mt-6">
          <button
            onClick={() => navigateTo('camera_scan')}
            className={`w-14 h-14 rounded-full bg-[#134e36] text-white flex items-center justify-center shadow-lg shadow-emerald-950/20 border-4 border-[#f8faf9] active:scale-95 transition-transform ${
              isCameraActive ? 'ring-2 ring-emerald-500 scale-105' : ''
            }`}
            title="Scan Crop Disease"
          >
            <Camera className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Tab 4: Prices / Advisory */}
        <button
          onClick={() => navigateTo('smart_advisory')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
            isPricesActive ? 'text-emerald-900 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <TrendingUp className="w-5 h-5 mb-0.5" strokeWidth={isPricesActive ? 2.5 : 2} />
          <span className="text-[10px] tracking-wider uppercase font-semibold">Prices</span>
        </button>

        {/* Tab 5: AI Chat or Profile */}
        <button
          onClick={() => navigateTo(currentScreen === 'chat' ? 'profile' : 'chat')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-colors ${
            isChatActive || isProfileActive ? 'text-emerald-900 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          {currentScreen === 'profile' ? (
            <>
              <User className="w-5 h-5 mb-0.5" strokeWidth={2.5} />
              <span className="text-[10px] tracking-wider uppercase font-semibold">Profile</span>
            </>
          ) : (
            <>
              <MessageSquare className="w-5 h-5 mb-0.5" strokeWidth={isChatActive ? 2.5 : 2} />
              <span className="text-[10px] tracking-wider uppercase font-semibold">AI Chat</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
