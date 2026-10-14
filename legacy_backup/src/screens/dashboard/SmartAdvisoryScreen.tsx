import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, CloudRain, Bot, Sprout, FlaskConical, Sun, CloudSun, Zap } from 'lucide-react';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const SmartAdvisoryScreen: React.FC = () => {
  const { goBack, profile } = useAppState();

  return (
    <div className="min-h-full bg-slate-50 pb-24 text-slate-900">
      {/* Header */}
      <div className="px-5 pt-4 pb-2 flex items-center gap-3">
        <button
          onClick={goBack}
          className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-extrabold text-slate-900 tracking-tight">
          Smart Advisory
        </h1>
      </div>

      <div className="px-5 space-y-5 pt-2">
        {/* Today's Forecast Blue Card */}
        <div className="bg-[#3b82f6] rounded-3xl p-6 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden">
          {/* Subtle light bubble */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none" />

          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-blue-100">
                TODAY'S FORECAST
              </p>
              <h2 className="text-5xl font-black tracking-tight mt-1 mb-1">
                24°C
              </h2>
              <p className="text-base font-semibold text-white">
                Light Rain Expected
              </p>
            </div>

            <div className="w-16 h-16 text-blue-100 flex items-center justify-center">
              <CloudRain className="w-14 h-14" strokeWidth={1.75} />
            </div>
          </div>

          {/* Sub Stats Bar */}
          <div className="mt-6 bg-white/15 backdrop-blur-md rounded-2xl p-3 flex justify-between text-center divide-x divide-white/20">
            <div className="flex-1 px-1">
              <span className="block text-[10px] uppercase font-bold tracking-wider text-blue-100">
                HUMIDITY
              </span>
              <span className="text-sm font-bold text-white">78%</span>
            </div>
            <div className="flex-1 px-1">
              <span className="block text-[10px] uppercase font-bold tracking-wider text-blue-100">
                WIND
              </span>
              <span className="text-sm font-bold text-white">12km/h</span>
            </div>
            <div className="flex-1 px-1">
              <span className="block text-[10px] uppercase font-bold tracking-wider text-blue-100">
                CHANCE
              </span>
              <span className="text-sm font-bold text-white">60% Rain</span>
            </div>
          </div>
        </div>

        {/* AI Planting Guide Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-[#0f3e28] flex items-center justify-center text-white">
              <Bot className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="font-extrabold text-base text-slate-900">
              AI Planting Guide
            </h3>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100/90 relative overflow-hidden">
            {/* Background soft bubble */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50/50 rounded-full blur-xl pointer-events-none" />

            <p className="text-slate-600 text-xs italic leading-relaxed mb-4 pb-3 border-b border-slate-100">
              "Based on your <strong className="text-slate-900 font-bold not-italic">Sandy Loam</strong> soil and upcoming <strong className="text-blue-700 font-bold not-italic">rainy season</strong> in {profile.location.split(',')[0]}..."
            </p>

            <div className="space-y-4">
              {/* Advice 1: Time to Plant Beans */}
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0">
                  <Sprout className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Time to Plant Beans
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    High soil moisture and mild temperatures over the next 10 days are ideal for bean germination.
                  </p>
                </div>
              </div>

              {/* Advice 2: Apply Nitrogen CAN */}
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-700 shrink-0">
                  <FlaskConical className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    Apply Nitrogen (CAN)
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Your soil is low in Nitrogen. Apply CAN fertilizer to your maize within the next 48 hours before the heavy rains.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Next 3 Days Section */}
        <div>
          <h3 className="font-extrabold text-base text-slate-900 mb-3">
            Next 3 Days
          </h3>

          <div className="grid grid-cols-3 gap-3">
            {/* Day 1 */}
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/90 text-center flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">
                TUE
              </span>
              <div className="w-8 h-8 rounded-full bg-amber-50 flex items-center justify-center mb-2">
                <Sun className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-base font-extrabold text-slate-900">26°C</span>
            </div>

            {/* Day 2 */}
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/90 text-center flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">
                WED
              </span>
              <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center mb-2">
                <CloudSun className="w-5 h-5 text-sky-500" />
              </div>
              <span className="text-base font-extrabold text-slate-900">23°C</span>
            </div>

            {/* Day 3 */}
            <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/90 text-center flex flex-col items-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-2">
                THU
              </span>
              <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center mb-2">
                <Zap className="w-5 h-5 text-indigo-500" />
              </div>
              <span className="text-base font-extrabold text-slate-900">21°C</span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
