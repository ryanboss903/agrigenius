import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ChevronRight, Sprout, BookOpen } from 'lucide-react';

export const LanguageSelectScreen: React.FC = () => {
  const { navigateTo, setLanguage } = useAppState();

  const handleSelectLanguage = (lang: 'en' | 'sw') => {
    setLanguage(lang);
    navigateTo('role_select');
  };

  return (
    <div className="min-h-full bg-[#0d4529] text-white flex flex-col justify-between p-6 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      {/* Top / Center Branding */}
      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 pt-12 pb-6">
        <div className="w-24 h-24 bg-white rounded-[28px] flex items-center justify-center shadow-2xl mb-6">
          <Sprout className="w-12 h-12 text-[#0d4529]" strokeWidth={2.5} />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-2">
          Farmers AI
        </h1>
        <p className="text-emerald-200/90 text-sm font-medium">
          Precision agriculture for Kenya
        </p>
      </div>

      {/* Language Options */}
      <div className="z-10 space-y-4 mb-8">
        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/90 text-center mb-3">
          CHOOSE YOUR LANGUAGE / CHAGUA LUGHA
        </p>

        {/* English */}
        <button
          onClick={() => handleSelectLanguage('en')}
          className="w-full bg-white text-slate-900 rounded-2xl p-4.5 flex items-center justify-between shadow-xl hover:bg-slate-50 transition-all active:scale-[0.99] group text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <BookOpen className="w-5 h-5 text-emerald-800" />
            </div>
            <div>
              <div className="font-bold text-base text-slate-900">English</div>
              <div className="text-[11px] tracking-wider font-semibold text-slate-400 uppercase">
                INTERNATIONAL
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Kiswahili */}
        <button
          onClick={() => handleSelectLanguage('sw')}
          className="w-full bg-[#165636]/80 border border-emerald-600/40 text-white rounded-2xl p-4.5 flex items-center justify-between backdrop-blur-sm hover:bg-[#165636] transition-all active:scale-[0.99] group text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-900/60 flex items-center justify-center text-emerald-200">
              <BookOpen className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <div className="font-bold text-base text-white">Kiswahili</div>
              <div className="text-[11px] tracking-wider font-semibold text-emerald-300/80 uppercase">
                MSWAHILI
              </div>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Footer Legal */}
      <div className="z-10 text-center pb-4">
        <p className="text-xs text-emerald-300/70 mb-1">
          By continuing you agree to our
        </p>
        <div className="flex items-center justify-center gap-2 text-xs text-white underline underline-offset-4 font-medium">
          <button onClick={() => navigateTo('help_safety')}>Terms</button>
          <span>&</span>
          <button onClick={() => navigateTo('help_safety')}>Privacy Policy</button>
        </div>
      </div>
    </div>
  );
};
