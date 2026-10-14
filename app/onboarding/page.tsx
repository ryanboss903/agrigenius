"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import {
  CROPS,
  CROP_CATEGORIES,
  KENYA_COUNTIES,
  FARM_SIZES,
  type CropItem,
  type CropCategory,
} from "@/lib/data/crops";
import { detectRealLocation } from "@/lib/utils/location";

type OnboardingStep = "location" | "farm_size" | "crops" | "summary";

const STEPS: OnboardingStep[] = ["location", "farm_size", "crops", "summary"];

// Coordinates fallback for Kenya agricultural hubs
const COUNTY_CENTROIDS: Record<string, { lat: number; lng: number; subcounty: string }> = {
  "Trans Nzoia": { lat: 1.018, lng: 35.006, subcounty: "Cherangany" },
  "Uasin Gishu": { lat: 0.5143, lng: 35.2698, subcounty: "Soy / Turbo" },
  "Nakuru": { lat: -0.3031, lng: 36.08, subcounty: "Njoro / Rongai" },
  "Kiambu": { lat: -1.1714, lng: 36.8356, subcounty: "Gatundu / Limuru" },
  "Kirinyaga": { lat: -0.4989, lng: 37.2803, subcounty: "Mwea / Kerugoya" },
  "Meru": { lat: 0.0463, lng: 37.6559, subcounty: "Imenti / Buuri" },
  "Machakos": { lat: -1.5177, lng: 37.2634, subcounty: "Mwala / Kangundo" },
  "Bungoma": { lat: 0.5696, lng: 34.5584, subcounty: "Kanduyi / Webuye" },
  "Nyeri": { lat: -0.4197, lng: 36.9511, subcounty: "Mathira / Othaya" },
  "Murang'a": { lat: -0.7211, lng: 37.1526, subcounty: "Kigumo / Kandara" },
  "Kisii": { lat: -0.6817, lng: 34.7667, subcounty: "Kitutu Chache" },
  "Kakamega": { lat: 0.2827, lng: 34.7519, subcounty: "Lugari / Malava" },
  "Kericho": { lat: -0.3677, lng: 35.2831, subcounty: "Bureti / Belgut" },
  "Bomet": { lat: -0.7813, lng: 35.3416, subcounty: "Chepalungu" },
  "Narok": { lat: -1.0783, lng: 35.8601, subcounty: "Narok North / Ololulung'a" },
  "Nyandarua": { lat: -0.1804, lng: 36.3688, subcounty: "Ol Kalou / Kinangop" },
};

const TOP_AGRICULTURAL_COUNTIES = [
  "Trans Nzoia",
  "Uasin Gishu",
  "Nakuru",
  "Kiambu",
  "Kirinyaga",
  "Meru",
  "Machakos",
  "Bungoma",
  "Nyeri",
];

// Single Crop Card Component with Full Image & Error Fallback
function CropCardItem({
  crop,
  isSelected,
  onToggle,
}: {
  crop: CropItem;
  isSelected: boolean;
  onToggle: () => void;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      onClick={onToggle}
      className={`group relative rounded-2xl overflow-hidden border-2 text-left transition-all duration-200 active:scale-[0.98] flex flex-col h-36 ${
        isSelected
          ? "border-forest-700 ring-2 ring-forest-600 shadow-md"
          : "border-slate-200 hover:border-slate-300 shadow-2xs bg-white"
      }`}
    >
      {/* Background Image or Fallback Gradient */}
      <div className="relative w-full h-full bg-slate-100 overflow-hidden">
        {!imageError ? (
          <img
            src={crop.image}
            alt={crop.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-emerald-800 to-forest-950 flex items-center justify-center p-2 text-center">
            <span className="text-white text-xs font-bold font-display opacity-80">
              🌱 {crop.name}
            </span>
          </div>
        )}

        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* Selected Checkmark Badge */}
        {isSelected ? (
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        ) : (
          <div className="absolute top-2 right-2 w-5 h-5 rounded-full border border-white/60 bg-black/30 backdrop-blur-xs flex items-center justify-center" />
        )}

        {/* Category tag */}
        <div className="absolute top-2 left-2">
          <span className="text-[10px] font-semibold text-white/90 bg-black/40 backdrop-blur-md px-2 py-0.5 rounded-md capitalize">
            {crop.category.replace("_", " ")}
          </span>
        </div>

        {/* Crop Name on Bottom */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5">
          <h3 className="font-bold text-white text-sm leading-snug drop-shadow-sm line-clamp-1">
            {crop.name}
          </h3>
          {crop.varieties && crop.varieties.length > 0 && (
            <p className="text-[10px] text-slate-300 line-clamp-1 mt-0.5">
              {crop.varieties.join(", ")}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

export default function OnboardingPage() {
  const router = useRouter();
  const { user, token, updateUser } = useAuth();
  const [step, setStep] = useState<OnboardingStep>("location");
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Form state
  const [county, setCounty] = useState(user?.county || "");
  const [subcounty, setSubcounty] = useState(user?.subcounty || "");
  const [latitude, setLatitude] = useState<number | null>(user?.latitude || null);
  const [longitude, setLongitude] = useState<number | null>(user?.longitude || null);
  const [farmSize, setFarmSize] = useState("");
  const [selectedCrops, setSelectedCrops] = useState<string[]>(
    user?.crops_grown?.length ? user.crops_grown : ["maize"]
  );
  const [cropFilter, setCropFilter] = useState<CropCategory | "all">("all");
  const [cropSearch, setCropSearch] = useState("");

  const currentIndex = STEPS.indexOf(step);

  // Auto-detect real-time location via GPS with network reverse-geocoding fallback
  const detectLocation = async () => {
    setLocationNotice("Detecting real-time farm location via GPS & spatial network...");
    setDetectingLocation(true);

    try {
      const loc = await detectRealLocation();
      setCounty(loc.county);
      setSubcounty(loc.subcounty);
      setLatitude(loc.latitude);
      setLongitude(loc.longitude);
      setLocationNotice(`✓ ${loc.accuracyDesc}: ${loc.subcounty ? `${loc.subcounty}, ` : ""}${loc.county} County locked!`);
    } catch {
      setLocationNotice("Could not auto-detect location. Please select your County from the options below.");
    } finally {
      setDetectingLocation(false);
    }
  };

  // Handle County Selection with Coordinate Auto-Fill
  const handleSelectCounty = (chosenCounty: string) => {
    setCounty(chosenCounty);
    const defaults = COUNTY_CENTROIDS[chosenCounty];
    if (defaults) {
      if (!latitude || !longitude) {
        setLatitude(defaults.lat);
        setLongitude(defaults.lng);
      }
      if (!subcounty) {
        setSubcounty(defaults.subcounty);
      }
    }
  };

  const toggleCrop = (id: string) => {
    setSelectedCrops((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const filteredCrops = CROPS.filter((c) => {
    if (cropFilter !== "all" && c.category !== cropFilter) return false;
    if (cropSearch.trim()) {
      const q = cropSearch.toLowerCase();
      const match =
        c.name.toLowerCase().includes(q) ||
        (c.varieties && c.varieties.some((v) => v.toLowerCase().includes(q)));
      if (!match) return false;
    }
    return true;
  });

  const goNext = () => {
    const i = currentIndex + 1;
    if (i < STEPS.length) setStep(STEPS[i]);
  };

  const goBack = () => {
    const i = currentIndex - 1;
    if (i >= 0) setStep(STEPS[i]);
  };

  const finishOnboarding = async () => {
    if (!token) return;
    setSaving(true);
    setSaveError(null);
    try {
      const finalLat = latitude || 1.018;
      const finalLng = longitude || 35.006;

      // 1. Persist user profile + crops + mark onboarding complete in Postgres
      const userRes = await api.users.updateMe(
        {
          county,
          subcounty,
          latitude: finalLat,
          longitude: finalLng,
          crops_grown: selectedCrops,
          onboarding_completed: true,
        },
        token
      );

      // 2. Persist farm record in Postgres
      await api.farms.updateMe(
        {
          latitude: finalLat,
          longitude: finalLng,
          primary_crops: selectedCrops,
        },
        token
      );

      // 3. Sync AuthContext so UI reflects real DB state
      updateUser(userRes.user);

      // 4. Navigate to dashboard
      router.replace("/home");
    } catch (err: any) {
      setSaveError(err.message || "Failed to save. Please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col">
      {/* Progress bar */}
      <div className="px-6 pt-6 pb-2">
        <div className="flex gap-1.5">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className={`flex-1 h-1 rounded-full transition-colors duration-300 ${
                i <= currentIndex ? "bg-forest-800" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between mt-3">
          <button
            onClick={step === "location" ? () => router.back() : goBack}
            className="text-sm font-medium text-slate-400 hover:text-slate-600"
          >
            {step === "location" ? "Back" : "← Previous"}
          </button>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Step {currentIndex + 1} of {STEPS.length}
          </span>
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 px-6 pb-6 flex flex-col page-enter" key={step}>
        {/* STEP 1: Location */}
        {step === "location" && (
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1.5 mt-4 font-display">
                Where is your farm?
              </h1>
              <p className="text-slate-500 text-sm mb-5 leading-relaxed">
                Your location powers soil pedology, micro-weather advisories, and nearby buyer matches.
              </p>

              {/* Auto-detect button */}
              <button
                type="button"
                onClick={detectLocation}
                disabled={detectingLocation}
                className="w-full p-4 rounded-2xl border-2 border-dashed border-forest-200 bg-forest-50/40 flex items-center gap-3 mb-4 hover:border-forest-400 transition-all active:scale-[0.99]"
              >
                <div className="w-10 h-10 rounded-xl bg-forest-100 flex items-center justify-center shrink-0 text-forest-800">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                </div>
                <div className="text-left flex-1">
                  <span className="font-bold text-forest-800 text-sm block">
                    {detectingLocation ? "Detecting location..." : latitude ? "Location detected" : "Auto-detect my location"}
                  </span>
                  <span className="text-xs text-slate-500">
                    {latitude
                      ? `GPS: ${latitude.toFixed(4)}, ${longitude?.toFixed(4)}`
                      : "Pinpoints your farm using device GPS"}
                  </span>
                </div>
                {latitude && (
                  <div className="w-6 h-6 rounded-full bg-forest-800 text-white flex items-center justify-center">
                    ✓
                  </div>
                )}
              </button>

              {/* Notice / Fallback Message */}
              {locationNotice && (
                <div className="p-3 mb-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
                  <span className="text-sm shrink-0">ℹ️</span>
                  <span>{locationNotice}</span>
                </div>
              )}

              {/* Quick Select Agricultural Counties */}
              <div className="mb-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Quick Select Top Agricultural Counties
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {TOP_AGRICULTURAL_COUNTIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleSelectCounty(c)}
                      className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-all ${
                        county === c
                          ? "bg-forest-800 text-white border-forest-800 shadow-2xs"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* County dropdown */}
              <div className="mb-4">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Or Choose from All 47 Kenya Counties
                </label>
                <select
                  value={county}
                  onChange={(e) => handleSelectCounty(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-base font-medium text-slate-900 focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800"
                >
                  <option value="">-- Select Kenya County --</option>
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {c} County
                    </option>
                  ))}
                </select>
              </div>

              {/* Subcounty */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Sub-County / Ward / Area
                </label>
                <input
                  type="text"
                  value={subcounty}
                  onChange={(e) => setSubcounty(e.target.value)}
                  placeholder="e.g. Cherangany, Mwea, Njoro"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-base font-medium text-slate-900 focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800"
                />
              </div>
            </div>

            <button
              onClick={goNext}
              disabled={!county}
              className="w-full bg-forest-800 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 hover:bg-forest-900 active:scale-[0.99] transition-all disabled:opacity-40 mt-6"
            >
              Continue to Farm Size
            </button>
          </div>
        )}

        {/* STEP 2: Farm Size */}
        {step === "farm_size" && (
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1.5 mt-4 font-display">
                How big is your farm?
              </h1>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                This helps us recommend appropriate crop volumes, seed rates, and fertilizer calculations.
              </p>

              <div className="space-y-2.5">
                {FARM_SIZES.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setFarmSize(size.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 text-left active:scale-[0.99] ${
                      farmSize === size.id
                        ? "border-forest-800 bg-forest-50/50 shadow-sm"
                        : "border-slate-100 bg-white hover:border-slate-200"
                    }`}
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      farmSize === size.id ? "bg-forest-100" : "bg-slate-50"
                    }`}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={farmSize === size.id ? "#134e36" : "#94a3b8"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="9" y1="21" x2="9" y2="9" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-slate-900 text-sm block">{size.label}</span>
                      <span className="text-xs text-slate-500">{size.description}</span>
                    </div>
                    {farmSize === size.id && (
                      <div className="w-6 h-6 rounded-full bg-forest-800 text-white flex items-center justify-center shrink-0 text-xs">
                        ✓
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={goNext}
              disabled={!farmSize}
              className="w-full bg-forest-800 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 hover:bg-forest-900 active:scale-[0.99] transition-all disabled:opacity-40 mt-6"
            >
              Continue to Crop Selection
            </button>
          </div>
        )}

        {/* STEP 3: Crops */}
        {step === "crops" && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mt-3 mb-1">
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight font-display">
                  What do you grow?
                </h1>
                <span className="text-xs font-bold text-forest-800 bg-forest-100 px-2.5 py-1 rounded-full">
                  {selectedCrops.length} Selected
                </span>
              </div>
              <p className="text-slate-500 text-xs mb-3 leading-relaxed">
                Select all crops you grow or plan to plant. Each plant unlocks custom disease diagnostics and live buyer demands.
              </p>

              {/* Working Search Bar with clear button */}
              <div className="relative mb-3">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  value={cropSearch}
                  onChange={(e) => setCropSearch(e.target.value)}
                  placeholder="Search 50+ Kenya crops (e.g. Maize, Tomatoes, Coffee, Sukuma)..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-forest-800 focus:bg-white transition-all"
                />
                {cropSearch && (
                  <button
                    type="button"
                    onClick={() => setCropSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs p-1"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Category filter pills */}
              <div className="flex gap-1.5 overflow-x-auto pb-2.5 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setCropFilter("all")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    cropFilter === "all"
                      ? "bg-forest-900 text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  All ({CROPS.length})
                </button>
                {CROP_CATEGORIES.map((cat) => {
                  const count = CROPS.filter((c) => c.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCropFilter(cat.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                        cropFilter === cat.id
                          ? "bg-forest-900 text-white shadow-2xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Crop grid - Large Beautiful Full Cards */}
              <div className="flex-1 overflow-y-auto pr-1 max-h-[50vh] sm:max-h-[55vh]">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-1">
                  {filteredCrops.map((crop) => (
                    <CropCardItem
                      key={crop.id}
                      crop={crop}
                      isSelected={selectedCrops.includes(crop.id)}
                      onToggle={() => toggleCrop(crop.id)}
                    />
                  ))}
                </div>

                {filteredCrops.length === 0 && (
                  <div className="text-center py-10">
                    <p className="text-xs text-slate-400 font-medium">
                      No crops found matching &ldquo;{cropSearch}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCropSearch("");
                        setCropFilter("all");
                      }}
                      className="text-xs text-forest-800 font-bold underline mt-1"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={goNext}
              disabled={selectedCrops.length === 0}
              className="w-full bg-forest-800 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 hover:bg-forest-900 active:scale-[0.99] transition-all disabled:opacity-40 mt-4"
            >
              Continue with {selectedCrops.length} Crop{selectedCrops.length !== 1 ? "s" : ""}
            </button>
          </div>
        )}

        {/* STEP 4: Summary */}
        {step === "summary" && (
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1.5 mt-4 font-display">
                You&apos;re all set!
              </h1>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                Review your farm profile. Everything is ready to calibrate your soil, weather, and marketplace feeds.
              </p>

              <div className="space-y-3">
                {/* Location card */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Location</p>
                  <p className="font-bold text-slate-900 text-sm">
                    {county}{subcounty ? `, ${subcounty}` : ""}
                  </p>
                  {latitude && (
                    <p className="text-xs text-slate-500 mt-0.5 font-mono">
                      GPS: {latitude.toFixed(4)}, {longitude?.toFixed(4)}
                    </p>
                  )}
                </div>

                {/* Farm size card */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Farm Acreage</p>
                  <p className="font-bold text-slate-900 text-sm">
                    {FARM_SIZES.find((s) => s.id === farmSize)?.label || "Smallholder (1–5 acres)"}
                  </p>
                </div>

                {/* Crops card */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Crops Planted ({selectedCrops.length})
                  </p>
                  <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                    {selectedCrops.map((id) => {
                      const crop = CROPS.find((c) => c.id === id);
                      return crop ? (
                        <div
                          key={id}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs"
                        >
                          <div className="w-5 h-5 rounded-md overflow-hidden bg-slate-100 shrink-0">
                            <img src={crop.image} alt={crop.name} className="w-full h-full object-cover" />
                          </div>
                          <span className="text-xs font-semibold text-slate-800">{crop.name}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>
            </div>

            {saveError && (
              <p className="text-xs text-red-600 font-medium text-center mt-3 px-2">{saveError}</p>
            )}

            <button
              onClick={finishOnboarding}
              disabled={saving}
              className="w-full bg-forest-800 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 hover:bg-forest-900 active:scale-[0.99] transition-all mt-6 disabled:opacity-60"
            >
              {saving ? "Saving your farm profile…" : "Start Farming with AgriGenius"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
