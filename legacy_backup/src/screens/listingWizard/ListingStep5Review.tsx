import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Send, MapPin, Truck, Calculator, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ListingStep5Review: React.FC = () => {
  const { goBack, listingDraft, publishListing, navigateTo } = useAppState();

  const totalValue = (listingDraft.quantity || 450) * (listingDraft.pricePerKg || 45);

  const handlePost = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
    publishListing();
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col justify-between p-6">
      <div>
        {/* Top Back & 5 Progress Bars (All Filled) */}
        <div className="flex items-center gap-4 mb-6 pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* 5 Progress Bars All Active */}
          <div className="flex-1 flex gap-1.5">
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
          Review Listing
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          One last check before your produce goes live to buyers.
        </p>

        {/* Listing Preview Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 mb-4">
          <div className="relative h-48 overflow-hidden">
            <img
              src="/assets/barn_maize.png"
              alt="Listing Produce"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
              <span className="bg-[#c2410c] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider self-start">
                FEATURED CROP
              </span>

              <div>
                <h3 className="text-xl font-black leading-tight">
                  {listingDraft.crop || 'White Maize'} (Dry)
                </h3>
                <p className="text-xs text-slate-200 mt-0.5">
                  {listingDraft.quantity || 450} {listingDraft.unit || 'kg'} · Ksh {listingDraft.pricePerKg || 45}/{listingDraft.unit || 'kg'}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2 text-xs font-semibold text-slate-700 bg-white">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#c2410c]" />
              <span>{listingDraft.location || 'Kiambu Road, Kiambu County'}</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#134e36]" />
              <span>Pickup Available</span>
            </div>
          </div>
        </div>

        {/* Dark Total Value Card */}
        <div className="bg-[#0b1320] text-white rounded-3xl p-5 flex items-center justify-between shadow-md mb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              TOTAL ESTIMATED VALUE
            </span>
            <div className="text-2xl font-black text-white mt-0.5">
              Ksh {totalValue.toLocaleString()}
            </div>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-slate-300">
            <Calculator className="w-6 h-6" />
          </div>
        </div>

        {/* Reach Note */}
        <div className="bg-sky-50/60 border border-sky-100 rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center text-sky-700 shrink-0">
            <Eye className="w-5 h-5" />
          </div>
          <p className="text-xs text-slate-600 leading-snug">
            Once posted, your listing will be visible to <strong className="text-slate-900 font-bold">850+ verified buyers</strong> in your region.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-6 pb-2 space-y-3">
        <button
          onClick={handlePost}
          className="w-full bg-[#134e36] hover:bg-[#0f3e2b] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span>Post Listing</span>
          <Send className="w-5 h-5" />
        </button>

        <div className="text-center">
          <button
            onClick={() => navigateTo('seller_dashboard')}
            className="text-xs font-semibold text-slate-400 hover:text-slate-600"
          >
            Save as Draft
          </button>
        </div>
      </div>
    </div>
  );
};
