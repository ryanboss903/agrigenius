import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';

export const ListingStep3Pricing: React.FC = () => {
  const { navigateTo, goBack, listingDraft, updateListingDraft } = useAppState();
  const [price, setPrice] = useState<number>(listingDraft.pricePerKg || 45);

  const handleContinue = () => {
    updateListingDraft({ pricePerKg: price });
    navigateTo('listing_step_4');
  };

  // Percentage on 20..80 range for indicator pin
  const minRange = 20;
  const maxRange = 70;
  const pinPercent = Math.min(Math.max(((price - minRange) / (maxRange - minRange)) * 100, 5), 95);

  return (
    <div className="min-h-full bg-slate-50 flex flex-col justify-between p-6">
      <div>
        {/* Top Back & 5-Step Progress */}
        <div className="flex items-center gap-4 mb-6 pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* 5 Progress Bars */}
          <div className="flex-1 flex gap-1.5">
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
          Pricing
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          Set a fair price for your <strong className="text-slate-800">{listingDraft.crop || 'Maize'}</strong> based on current market trends.
        </p>

        {/* Price Display */}
        <div className="text-center mb-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            PRICE PER {listingDraft.unit ? listingDraft.unit.toUpperCase() : 'KG'} (KSH)
          </p>

          <div className="flex items-baseline justify-center gap-2">
            <span className="text-2xl font-bold text-slate-400">Ksh</span>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value) || 0)}
              className="text-6xl font-black text-[#134e36] tracking-tight w-36 text-center bg-transparent focus:outline-none"
            />
          </div>

          <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold mt-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>RECOMMENDED</span>
          </div>
        </div>

        {/* Market Benchmark 3-Zone Bar */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 mb-5">
          <div className="flex items-center justify-between text-xs mb-3">
            <span className="font-bold uppercase text-[11px] text-slate-400 tracking-wider">
              MARKET BENCHMARK
            </span>
            <span className="font-extrabold text-emerald-800">
              Avg: Ksh 42/{listingDraft.unit || 'kg'}
            </span>
          </div>

          {/* Bar with Indicator */}
          <div className="relative pt-6 pb-2">
            {/* Pointer Pill */}
            <div
              className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
              style={{ left: `${pinPercent}%` }}
            >
              <span className="bg-slate-950 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                Your Price
              </span>
              <div className="w-0.5 h-4 bg-slate-950" />
            </div>

            {/* 3 Colors Segment Bar */}
            <div className="h-3 rounded-full overflow-hidden flex shadow-inner">
              <div className="w-1/3 bg-amber-400" title="Low zone" />
              <div className="w-1/3 bg-emerald-500" title="Ideal zone" />
              <div className="w-1/3 bg-rose-500" title="High zone" />
            </div>

            {/* Range Labels */}
            <div className="flex justify-between text-[10px] font-semibold text-slate-400 mt-2">
              <span>LOW (30)</span>
              <span>IDEAL (40-50)</span>
              <span>HIGH (60+)</span>
            </div>
          </div>

          {/* Slider for interactive price tweak */}
          <input
            type="range"
            min="25"
            max="65"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full mt-3 accent-[#134e36]"
          />
        </div>

        {/* Price Trend Card */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-900 leading-tight">
              Price Trend
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {listingDraft.crop || 'Maize'} prices in your area have <strong className="text-emerald-700 font-bold">risen by 8%</strong> this week due to high demand from Nairobi.
            </p>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="pt-6 pb-2">
        <button
          onClick={handleContinue}
          className="w-full bg-[#134e36] hover:bg-[#0f3e2b] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span>Continue</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
