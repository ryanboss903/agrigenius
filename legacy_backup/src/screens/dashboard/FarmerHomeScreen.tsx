import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Sprout, Sun, Droplets, TrendingUp, CloudRain, Coins, BookOpen, CheckCircle2 } from 'lucide-react';
import { CropHealthChart } from '../../components/Charts/CropHealthChart';
import { BottomNav } from '../../components/Navigation/BottomNav';

export const FarmerHomeScreen: React.FC = () => {
  const { navigateTo, profile } = useAppState();
  const [insightDismissed, setInsightDismissed] = useState(false);
  const [irrigationStarted, setIrrigationStarted] = useState(false);

  return (
    <div className="min-h-full bg-[#f6f8f7] pb-24 text-slate-900">
      {/* Top App Bar */}
      <div className="bg-[#f6f8f7] px-5 pt-4 pb-3 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#0f3e28] flex items-center justify-center text-white shadow-sm">
            <Sprout className="w-6 h-6 text-emerald-400" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900">
            Farmers AI
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Weather notification bell */}
          <button
            onClick={() => navigateTo('smart_advisory')}
            className="relative w-10 h-10 rounded-2xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-50 active:scale-95 transition-all"
            title="Weather Advisory"
          >
            <Sun className="w-5 h-5 text-amber-500 fill-amber-500/20" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* GET ADVICE Button */}
          <button
            onClick={() => navigateTo('smart_advisory')}
            className="bg-[#c2410c] hover:bg-[#9a3412] text-white px-3.5 py-2 rounded-2xl font-bold text-xs tracking-wider uppercase shadow-md shadow-orange-900/10 active:scale-95 transition-all"
          >
            GET ADVICE
          </button>
        </div>
      </div>

      <div className="px-5 space-y-4 pt-1">
        {/* Sunrise Mountain Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden shadow-sm h-36 flex flex-col justify-end p-5 text-white">
          <img
            src="/assets/sunrise_mountain.png"
            alt="Sunrise Mountain"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          <div className="relative z-10">
            <p className="text-xs font-medium text-slate-200 tracking-wide">
              Monday, 24 Nov · 08:14
            </p>
            <h2 className="text-2xl font-bold text-white tracking-tight mt-0.5">
              Good morning, {profile.name ? profile.name.split(' ')[0] : 'Juma'}
            </h2>
          </div>
        </div>

        {/* Live AI Insight Card */}
        {!insightDismissed && (
          <div className="bg-[#124227] rounded-3xl p-5 text-white shadow-lg shadow-emerald-950/15 relative overflow-hidden">
            {/* Soft decorative glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-lime-400">
                LIVE AI INSIGHT
              </span>
            </div>

            <h3 className="font-bold text-lg leading-snug text-white mb-2">
              Irrigation cycle should start in <span className="text-lime-400">2 hours</span> due to rising temperatures.
            </h3>

            <p className="text-xs text-emerald-100/80 leading-relaxed mb-4">
              Your {profile.primaryCrop.toLowerCase()} plot in {profile.location.split(',')[0]} is entering peak evapotranspiration. A 4-minute drip cycle now prevents a 12% yield drop this week.
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setIrrigationStarted(true)}
                disabled={irrigationStarted}
                className="bg-[#bef264] hover:bg-[#a3e635] text-slate-900 px-5 py-2.5 rounded-full font-bold text-xs transition-all active:scale-95 shadow-sm flex items-center gap-1.5"
              >
                {irrigationStarted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-800" />
                    <span>Cycle Active</span>
                  </>
                ) : (
                  'Start irrigation'
                )}
              </button>

              <button
                onClick={() => setInsightDismissed(true)}
                className="border border-white/30 hover:bg-white/10 text-white px-5 py-2.5 rounded-full font-semibold text-xs transition-all active:scale-95"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* Dual Metric Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          {/* Metric 1: Soil Moisture */}
          <div
            onClick={() => navigateTo('smart_advisory')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/80 flex flex-col justify-between cursor-pointer hover:border-emerald-200 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-2">
              <Droplets className="w-5 h-5 fill-emerald-600/20" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">Soil Moisture</p>
              <h4 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                42<span className="text-base font-bold text-slate-400">%</span>
              </h4>
              <p className="text-[11px] font-semibold text-emerald-700 mt-1 flex items-center gap-1">
                ↓ Drier than yesterday
              </p>
            </div>
          </div>

          {/* Metric 2: Market Prices */}
          <div
            onClick={() => navigateTo('seller_dashboard')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/80 flex flex-col justify-between cursor-pointer hover:border-emerald-200 transition-all"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-700 mb-2">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">Market Prices</p>
              <h4 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5 truncate">
                {profile.primaryCrop}
              </h4>
              <p className="text-[11px] font-semibold text-emerald-600 mt-1 flex items-center gap-1">
                ↑ +5.2% in Nairobi
              </p>
            </div>
          </div>
        </div>

        {/* Crop Health Timeline */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100/80">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-base text-slate-900">Crop Health Timeline</h3>
            <span className="text-xs text-slate-400 font-medium">Last 7 days</span>
          </div>
          <p className="text-xs text-slate-400 mb-3 font-medium">
            NDVI index · healthy above 0.6
          </p>

          <CropHealthChart />
        </div>

        {/* Your Feed Section */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-extrabold text-lg text-slate-900">Your Feed</h3>
            <button
              onClick={() => navigateTo('smart_advisory')}
              className="text-xs font-bold text-emerald-800 hover:underline"
            >
              See all
            </button>
          </div>

          {/* Feed Card 1 */}
          <div
            onClick={() => navigateTo('smart_advisory')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/80 flex items-start gap-3.5 cursor-pointer hover:border-slate-200 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 shrink-0">
              <CloudRain className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-sm text-slate-900 leading-snug">
                Weather alert: Heavy rain expected in Kiambu
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Cover your seedbeds before Thursday evening.
              </p>
              <span className="text-[11px] text-slate-400 mt-2 block font-medium">
                2 hours ago
              </span>
            </div>
          </div>

          {/* Feed Card 2 */}
          <div
            onClick={() => navigateTo('seller_dashboard')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/80 flex items-start gap-3.5 cursor-pointer hover:border-slate-200 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
              <Coins className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-sm text-slate-900 leading-snug">
                Market Tip: Coffee prices up by 3%
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                A good time to sell your dried beans.
              </p>
              <span className="text-[11px] text-slate-400 mt-2 block font-medium">
                Yesterday
              </span>
            </div>
          </div>

          {/* Feed Card 3 */}
          <div
            onClick={() => navigateTo('chat')}
            className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100/80 flex items-start gap-3.5 cursor-pointer hover:border-slate-200 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-700 shrink-0">
              <BookOpen className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-sm text-slate-900 leading-snug">
                New guide: Organic pest control
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Reduce costs with neem-based sprays.
              </p>
              <span className="text-[11px] text-slate-400 mt-2 block font-medium">
                2 days ago
              </span>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};
