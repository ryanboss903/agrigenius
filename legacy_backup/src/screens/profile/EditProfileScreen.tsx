import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, Camera, User, MapPin, Mountain, Sprout, ChevronDown } from 'lucide-react';

export const EditProfileScreen: React.FC = () => {
  const { goBack, profile, updateProfile, navigateTo } = useAppState();

  const [name, setName] = useState(profile.name);
  const [location, setLocation] = useState(profile.location);
  const [farmSize, setFarmSize] = useState(profile.farmSize);
  const [primaryCrop, setPrimaryCrop] = useState(profile.primaryCrop);
  const [bio, setBio] = useState(profile.bio);

  const handleSave = () => {
    updateProfile({
      name,
      location,
      farmSize,
      primaryCrop,
      bio
    });
    navigateTo('profile');
  };

  return (
    <div className="min-h-full bg-slate-50 pb-12 p-6 flex flex-col justify-between text-slate-900">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6 pt-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-xl font-extrabold text-slate-900">
            Edit Profile
          </h1>

          <button
            onClick={handleSave}
            className="text-sm font-bold text-[#134e36] hover:underline"
          >
            Save
          </button>
        </div>

        {/* Center Photo Section */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-2">
            <div className="w-24 h-24 rounded-3xl p-1 bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-lg overflow-hidden">
              <img
                src={profile.avatar || '/assets/profile_samuel.png'}
                alt={name}
                className="w-full h-full object-cover rounded-[22px]"
              />
            </div>
            <button
              onClick={() => alert('Photo upload simulated')}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#134e36] text-white flex items-center justify-center shadow-md border-2 border-white"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => alert('Photo upload simulated')}
            className="text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-emerald-700"
          >
            CHANGE PROFILE PHOTO
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
              FULL NAME
            </label>
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex items-center gap-3 shadow-sm">
              <User className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-sm font-bold text-slate-900 bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
              LOCATION
            </label>
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex items-center gap-3 shadow-sm">
              <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full text-sm font-bold text-slate-900 bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Farm Size */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
              FARM SIZE (ACRES)
            </label>
            <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex items-center gap-3 shadow-sm">
              <Mountain className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={farmSize}
                onChange={(e) => setFarmSize(e.target.value)}
                className="w-full text-sm font-bold text-slate-900 bg-transparent focus:outline-none"
              />
            </div>
          </div>

          {/* Primary Crop Dropdown */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
              PRIMARY CROP
            </label>
            <div className="relative">
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3.5 flex items-center gap-3 shadow-sm">
                <Sprout className="w-5 h-5 text-slate-400 shrink-0" />
                <select
                  value={primaryCrop}
                  onChange={(e) => setPrimaryCrop(e.target.value)}
                  className="w-full text-sm font-bold text-slate-900 bg-transparent appearance-none focus:outline-none pr-8"
                >
                  <option value="Maize">Maize</option>
                  <option value="Coffee">Coffee</option>
                  <option value="Tea">Tea</option>
                  <option value="Tomatoes">Tomatoes</option>
                  <option value="Beans">Beans</option>
                  <option value="Potatoes">Potatoes</option>
                </select>
                <ChevronDown className="w-5 h-5 text-slate-400 absolute right-4 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Bio / About */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 px-1">
              BIO / ABOUT
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-xs font-semibold text-slate-800 leading-relaxed shadow-sm focus:outline-none focus:border-emerald-600"
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="pt-6 space-y-3">
        <button
          onClick={handleSave}
          className="w-full bg-[#134e36] hover:bg-[#0f3e2b] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 active:scale-[0.99] transition-all"
        >
          Update Profile
        </button>

        <div className="text-center">
          <button
            onClick={goBack}
            className="text-xs font-semibold text-slate-400 hover:text-slate-600"
          >
            Cancel Changes
          </button>
        </div>
      </div>
    </div>
  );
};
