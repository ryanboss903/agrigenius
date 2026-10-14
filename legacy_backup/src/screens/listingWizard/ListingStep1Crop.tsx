import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { X, Search, Check, ArrowRight } from 'lucide-react';

export const ListingStep1Crop: React.FC = () => {
  const { navigateTo, listingDraft, updateListingDraft } = useAppState();
  const [selectedCrop, setSelectedCrop] = useState<string>(listingDraft.crop || 'Maize');
  const [search, setSearch] = useState('');

  const crops = [
    { id: 'Maize', name: 'Maize', image: '/assets/crop_maize.png' },
    { id: 'Beans', name: 'Beans', image: '/assets/crop_beans.png' },
    { id: 'Tomatoes', name: 'Tomatoes', image: '/assets/crop_tomatoes.png' },
    { id: 'Onions', name: 'Onions', image: '/assets/crop_onions.png' },
    { id: 'Potatoes', name: 'Potatoes', image: '/assets/crop_potatoes.png' },
    { id: 'Cabbage', name: 'Cabbage', image: '/assets/crop_cabbage.png' },
  ];

  const handleContinue = () => {
    updateListingDraft({ crop: selectedCrop });
    navigateTo('listing_step_2');
  };

  const filteredCrops = crops.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-full bg-slate-50 flex flex-col justify-between p-6">
      <div>
        {/* Top Close & 5-Step Progress */}
        <div className="flex items-center gap-4 mb-6 pt-1">
          <button
            onClick={() => navigateTo('seller_dashboard')}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>

          {/* 5 Progress Bars */}
          <div className="flex-1 flex gap-1.5">
            <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
          What are you selling?
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          Select the primary crop for this listing.
        </p>

        {/* Search Input */}
        <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-2.5 shadow-sm mb-6">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops..."
            className="w-full bg-transparent text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
          />
        </div>

        {/* Crops 2x3 Grid */}
        <div className="grid grid-cols-2 gap-3.5">
          {filteredCrops.map((c) => {
            const isSelected = selectedCrop === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCrop(c.id)}
                className={`relative bg-white rounded-3xl p-4 border-2 flex flex-col items-center justify-center gap-3 shadow-sm transition-all active:scale-[0.98] ${
                  isSelected
                    ? 'border-[#134e36] ring-1 ring-[#134e36]/20'
                    : 'border-slate-100 hover:border-slate-200'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#134e36] text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                )}

                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-slate-50 flex items-center justify-center p-1">
                  <img
                    src={c.image}
                    alt={c.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <span className="font-bold text-slate-900 text-sm">
                  {c.name}
                </span>
              </button>
            );
          })}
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
