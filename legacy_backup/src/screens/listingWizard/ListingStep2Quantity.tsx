import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const ListingStep2Quantity: React.FC = () => {
  const { navigateTo, goBack, listingDraft, updateListingDraft } = useAppState();
  const [quantity, setQuantity] = useState<string>(listingDraft.quantity ? String(listingDraft.quantity) : '450');
  const [selectedUnit, setSelectedUnit] = useState<string>(listingDraft.unit || 'kg');

  const units = [
    { id: 'kg', label: 'kg', sub: 'KILOGRAM' },
    { id: 'Bag', label: 'Bag', sub: '90 KG' },
    { id: 'Debe', label: 'Debe', sub: '20 LITERS' },
    { id: 'Goro', label: 'Goro', sub: '2 KG' },
    { id: 'Crate', label: 'Crate', sub: 'STANDARD' },
    { id: 'Other', label: '...', sub: 'OTHER' },
  ];

  const handleContinue = () => {
    updateListingDraft({
      quantity: Number(quantity) || 0,
      unit: selectedUnit
    });
    navigateTo('listing_step_3');
  };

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
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
            <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
          Quantity & Units
        </h1>
        <p className="text-slate-500 text-sm mb-6">
          How much <strong className="text-slate-800">{listingDraft.crop || 'Maize'}</strong> do you have available for sale?
        </p>

        {/* Enter Quantity Big Input */}
        <div className="mb-6">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            ENTER QUANTITY
          </label>
          <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 text-center shadow-sm">
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="0.00"
              className="w-full text-center text-4xl font-black text-slate-800 bg-transparent focus:outline-none placeholder-slate-300"
            />
          </div>
        </div>

        {/* Select Unit Grid */}
        <div className="mb-6">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
            SELECT UNIT
          </label>
          <div className="grid grid-cols-3 gap-3">
            {units.map((u) => {
              const isSelected = selectedUnit === u.id;
              return (
                <button
                  key={u.id}
                  onClick={() => setSelectedUnit(u.id)}
                  className={`p-3.5 rounded-2xl flex flex-col items-center justify-center transition-all active:scale-[0.98] ${
                    isSelected
                      ? 'bg-[#134e36] text-white shadow-md'
                      : 'bg-white border border-slate-200/80 text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <span className="text-base font-extrabold">{u.label}</span>
                  <span
                    className={`text-[9px] font-bold tracking-wider mt-0.5 uppercase ${
                      isSelected ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    {u.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Local Buyer Tip Banner */}
        <div className="bg-[#fef3c7]/60 border border-amber-200/70 rounded-2xl p-4 flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-[#b45309] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
            i
          </div>
          <p className="text-xs text-amber-950 leading-relaxed font-medium">
            Most buyers in <strong className="font-bold">Nairobi</strong> search for maize in <strong className="font-bold">90kg Bags</strong>.
          </p>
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
