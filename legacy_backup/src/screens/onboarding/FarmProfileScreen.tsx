import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { MapPin, ChevronDown, Check } from 'lucide-react';
import { KENYA_COUNTIES } from '../../data/mockData';

export const FarmProfileScreen: React.FC = () => {
  const { navigateTo, profile, updateProfile } = useAppState();
  const [fullName, setFullName] = useState(profile.name || 'Juma Omari');
  const [selectedLocation, setSelectedLocation] = useState(profile.location || 'Kiambu County');
  const [selectedCrops, setSelectedCrops] = useState<string[]>(['Maize']);

  const crops = [
    { id: 'Maize', name: 'Maize', img: '/assets/crop_maize.png' },
    { id: 'Coffee', name: 'Coffee', img: '/assets/coffee_berries.png' },
    { id: 'Tea', name: 'Tea', img: '/assets/tea_leaves.png' },
    { id: 'Tomatoes', name: 'Tomatoes', img: '/assets/crop_tomatoes.png' },
  ];

  const toggleCrop = (cropId: string) => {
    if (selectedCrops.includes(cropId)) {
      if (selectedCrops.length > 1) {
        setSelectedCrops(selectedCrops.filter((c) => c !== cropId));
      }
    } else {
      setSelectedCrops([...selectedCrops, cropId]);
    }
  };

  const handleContinue = () => {
    updateProfile({
      name: fullName,
      location: selectedLocation,
      primaryCrop: selectedCrops[0] || 'Maize'
    });
    navigateTo('home');
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col justify-between p-6">
      {/* Top Progress Indicator */}
      <div>
        <div className="flex gap-2 mb-6 pt-2">
          <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          <div className="flex-1 h-1.5 rounded-full bg-[#134e36]" />
          <div className="flex-1 h-1.5 rounded-full bg-slate-200" />
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          Build your farm <br />
          profile
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed mb-6">
          This helps us tailor AI insights to your crops and location.
        </p>

        {/* Form */}
        <div className="space-y-5">
          {/* Full Name */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              FULL NAME
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Juma Omari"
              className="w-full bg-white border border-slate-200 rounded-2xl px-4 py-3.5 text-base font-semibold text-slate-900 shadow-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              LOCATION
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-emerald-800">
                <MapPin className="w-5 h-5 fill-emerald-800/20" />
              </div>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-10 py-3.5 text-base font-semibold text-slate-900 shadow-sm appearance-none focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              >
                {KENYA_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* What Do You Grow? */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              WHAT DO YOU GROW?
            </label>
            <div className="grid grid-cols-2 gap-3">
              {crops.map((crop) => {
                const isSelected = selectedCrops.includes(crop.id);
                return (
                  <button
                    key={crop.id}
                    onClick={() => toggleCrop(crop.id)}
                    className={`relative p-4 rounded-2xl bg-white border-2 flex flex-col items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] ${
                      isSelected
                        ? 'border-emerald-700 ring-1 ring-emerald-700/20'
                        : 'border-slate-100 hover:border-slate-200'
                    }`}
                  >
                    {/* Selected badge */}
                    {isSelected && (
                      <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#134e36] text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}

                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center overflow-hidden p-1">
                      <img
                        src={crop.img}
                        alt={crop.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-bold text-slate-900 text-sm">
                      {crop.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-6 pb-2">
        <button
          onClick={handleContinue}
          className="w-full bg-[#134e36] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 hover:bg-[#0f3e2b] active:scale-[0.99] transition-all"
        >
          Continue
        </button>
      </div>
    </div>
  );
};
