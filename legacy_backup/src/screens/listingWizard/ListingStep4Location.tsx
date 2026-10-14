import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Crosshair, MapPin, Search, Check } from 'lucide-react';

export const ListingStep4Location: React.FC = () => {
  const { navigateTo, goBack, listingDraft, updateListingDraft } = useAppState();
  const [landmark, setLandmark] = useState(listingDraft.landmark || 'Near Rock City');

  const handleConfirm = () => {
    updateListingDraft({
      landmark,
      location: `Kiambu Road, ${landmark}, Kiambu County`
    });
    navigateTo('listing_step_5');
  };

  return (
    <div className="relative h-full min-h-[640px] flex flex-col justify-between bg-slate-100 overflow-hidden">
      {/* Map Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/map_pickup.png"
          alt="Map"
          className="w-full h-full object-cover object-center"
        />
        {/* Center Target Pin */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
          <div className="bg-[#134e36] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg mb-1 whitespace-nowrap">
            Pickup Location
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-600/30 flex items-center justify-center animate-ping absolute" />
          <div className="w-9 h-9 rounded-full bg-[#134e36] text-white flex items-center justify-center shadow-xl border-2 border-white relative z-10">
            <MapPin className="w-5 h-5 fill-white" />
          </div>
        </div>
      </div>

      {/* Top Header Floating Controls */}
      <div className="relative z-10 p-5 flex items-center gap-3">
        <button
          onClick={goBack}
          className="w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white active:scale-95 transition-all shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* 5-Step Progress in frosted glass */}
        <div className="flex-1 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-sm flex items-center gap-1.5 border border-white/60">
          <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
        </div>

        {/* GPS Locate Button */}
        <button
          onClick={() => alert('GPS auto-located to Karatina / Kiambu coordinates')}
          className="w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white active:scale-95 transition-all shrink-0"
          title="Current location"
        >
          <Crosshair className="w-5 h-5 text-emerald-800" />
        </button>
      </div>

      {/* Bottom Sheet Drawer */}
      <div className="relative z-10 bg-white rounded-t-[36px] shadow-2xl p-6 pt-3 space-y-5">
        {/* Grabber */}
        <div className="w-12 h-1.5 rounded-full bg-slate-200 mx-auto" />

        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Set Pickup Location
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Buyers will see this location to calculate transport costs.
          </p>
        </div>

        {/* Selected Location Card */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
            <MapPin className="w-6 h-6 fill-emerald-800/20" />
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">
              SELECTED LOCATION
            </span>
            <h4 className="font-extrabold text-sm text-slate-900">
              Kiambu Road, {landmark}
            </h4>
            <p className="text-xs text-slate-500 font-medium">
              Kiambu County, Kenya
            </p>
          </div>
        </div>

        {/* Search Landmark */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-2.5 shadow-sm">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={landmark}
            onChange={(e) => setLandmark(e.target.value)}
            placeholder="Enter landmark or farm name"
            className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
          />
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          className="w-full bg-[#134e36] hover:bg-[#0f3e2b] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span>Confirm Location</span>
          <Check className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
