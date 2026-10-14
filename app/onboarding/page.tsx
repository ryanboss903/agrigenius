"use client";

import { useState, useMemo } from "react";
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
import {
  detectRealLocation,
  KENYA_COUNTY_COORDINATES,
} from "@/lib/utils/location";

type OnboardingStep = "location" | "farm_size" | "crops" | "summary";
type LocationSubStep = "intro" | "map" | "search";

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

// Buyer volume categories
const BUYER_VOLUME_BRACKETS = [
  { id: "micro", label: "Under 2 Tonnes/mo", desc: "Local shop, restaurant or fresh aggregator", typical: 1.5 },
  { id: "small", label: "2 – 15 Tonnes/mo", desc: "Regional wholesale commodity merchant", typical: 8 },
  { id: "medium", label: "15 – 50 Tonnes/mo", desc: "Commercial grain miller & food processor", typical: 30 },
  { id: "large", label: "50+ Tonnes/mo", desc: "National off-taker, exporter or institution", typical: 100 },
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
      className={`group relative rounded-2xl overflow-hidden border-2 text-left transition-all duration-200 active:scale-[0.97] flex flex-col h-40 ${
        isSelected
          ? "border-emerald-600 ring-2 ring-emerald-500 shadow-md shadow-emerald-950/20"
          : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 shadow-2xs"
      }`}
    >
      {/* Background Image or Fallback Gradient */}
      <div className="relative w-full h-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Selected Checkmark Badge */}
        {isSelected ? (
          <div className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md animate-in zoom-in-75 duration-150">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        ) : (
          <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full border border-white/60 bg-black/30 backdrop-blur-xs flex items-center justify-center group-hover:border-white transition-colors" />
        )}

        {/* Category tag */}
        <div className="absolute top-2.5 left-2.5">
          <span className="text-[10px] font-semibold text-white/90 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md capitalize">
            {crop.category.replace("_", " ")}
          </span>
        </div>

        {/* Crop Name & Details on Bottom */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5">
          <h3 className="font-bold text-white text-sm leading-snug drop-shadow-sm line-clamp-1">
            {crop.name}
          </h3>
          {crop.varieties && crop.varieties.length > 0 && (
            <p className="text-[10px] text-slate-300 line-clamp-1 mt-0.5">
              {crop.varieties.slice(0, 2).join(", ")}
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
  const isBuyer = user?.role === "buyer";

  // Navigation steps & substeps
  const [step, setStep] = useState<OnboardingStep>("location");
  const [locationSubStep, setLocationSubStep] = useState<LocationSubStep>("intro");

  // Location states
  const [detectingLocation, setDetectingLocation] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [county, setCounty] = useState(user?.county || "");
  const [subcounty, setSubcounty] = useState(user?.subcounty || "");
  const [latitude, setLatitude] = useState<number | null>(user?.latitude || null);
  const [longitude, setLongitude] = useState<number | null>(user?.longitude || null);
  const [countySearch, setCountySearch] = useState("");

  // Step 2: Farm Size (Farmer) / Sourcing Volume (Buyer)
  // Numeric keypad direct input state
  const [exactAcres, setExactAcres] = useState<string>("3.5");
  const [farmSize, setFarmSize] = useState<string>("1_5");
  // For buyer
  const [sourcingVolume, setSourcingVolume] = useState<string>("20");
  const [buyerVolumeBracket, setBuyerVolumeBracket] = useState<string>("small");

  // Step 3: Crops
  const [selectedCrops, setSelectedCrops] = useState<string[]>(
    user?.crops_grown?.length ? user.crops_grown : ["maize", "beans"]
  );
  const [cropFilter, setCropFilter] = useState<CropCategory | "all">("all");
  const [cropSearch, setCropSearch] = useState("");

  // Saving state
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const currentIndex = STEPS.indexOf(step);

  // Sync exactAcres with farmSize bracket
  const handleAcresChange = (valStr: string) => {
    setExactAcres(valStr);
    const val = parseFloat(valStr);
    if (!isNaN(val)) {
      if (val < 1) setFarmSize("under_1");
      else if (val <= 5) setFarmSize("1_5");
      else if (val <= 20) setFarmSize("5_20");
      else if (val <= 50) setFarmSize("20_50");
      else setFarmSize("over_50");
    }
  };

  const handleSelectFarmBracket = (sizeId: string) => {
    setFarmSize(sizeId);
    if (sizeId === "under_1") setExactAcres("0.75");
    else if (sizeId === "1_5") setExactAcres("3.0");
    else if (sizeId === "5_20") setExactAcres("10.0");
    else if (sizeId === "20_50") setExactAcres("35.0");
    else if (sizeId === "over_50") setExactAcres("75.0");
  };

  // Sync sourcingVolume for buyer
  const handleVolumeChange = (valStr: string) => {
    setSourcingVolume(valStr);
    const val = parseFloat(valStr);
    if (!isNaN(val)) {
      if (val < 2) setBuyerVolumeBracket("micro");
      else if (val <= 15) setBuyerVolumeBracket("small");
      else if (val <= 50) setBuyerVolumeBracket("medium");
      else setBuyerVolumeBracket("large");
    }
  };

  const handleSelectBuyerBracket = (bracketId: string) => {
    setBuyerVolumeBracket(bracketId);
    const bracket = BUYER_VOLUME_BRACKETS.find((b) => b.id === bracketId);
    if (bracket) {
      setSourcingVolume(bracket.typical.toString());
    }
  };

  // High-tech GPS Detection
  const detectLocation = async () => {
    setDetectingLocation(true);
    setLocationNotice(null);

    try {
      const loc = await detectRealLocation();
      setCounty(loc.county);
      setSubcounty(loc.subcounty || "");
      setLatitude(loc.latitude);
      setLongitude(loc.longitude);
      // Auto advance to interactive map view
      setLocationSubStep("map");
    } catch {
      // Fallback gracefully to a premier agricultural county
      const fallback = COUNTY_CENTROIDS["Nakuru"] || { lat: -0.3031, lng: 36.08, subcounty: "Njoro" };
      setCounty("Nakuru");
      setSubcounty(fallback.subcounty);
      setLatitude(fallback.lat);
      setLongitude(fallback.lng);
      setLocationNotice("Calibrated to Nakuru Agricultural Hub. You can adjust your location below.");
      setLocationSubStep("map");
    } finally {
      setDetectingLocation(false);
    }
  };

  // Select a County manually
  const handleSelectCounty = (chosenCounty: string, chosenSubcounty?: string) => {
    setCounty(chosenCounty);
    const defaults = COUNTY_CENTROIDS[chosenCounty] || KENYA_COUNTY_COORDINATES[chosenCounty];
    if (defaults) {
      setLatitude(defaults.lat);
      setLongitude(defaults.lng);
      setSubcounty(
        chosenSubcounty ||
        (Array.isArray((defaults as any).subcounties) ? (defaults as any).subcounties[0] : (defaults as any).subcounty || "")
      );
    }
    // Transition to the map view for confirmation
    setLocationSubStep("map");
  };

  // Skip location button handler
  const handleSkipLocation = () => {
    if (!county) {
      setCounty("Nakuru");
      setSubcounty("Njoro");
      setLatitude(-0.3031);
      setLongitude(36.08);
    }
    setStep("farm_size");
  };

  const toggleCrop = (id: string) => {
    setSelectedCrops((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  // Filtered counties for search screen
  const filteredCounties = useMemo(() => {
    if (!countySearch.trim()) return KENYA_COUNTIES;
    const q = countySearch.toLowerCase().trim();
    return KENYA_COUNTIES.filter((c) => {
      const matchCounty = c.toLowerCase().includes(q);
      const coordData = KENYA_COUNTY_COORDINATES[c];
      const matchSub = coordData?.subcounties?.some((s) => s.toLowerCase().includes(q));
      return matchCounty || matchSub;
    });
  }, [countySearch]);

  const filteredCrops = useMemo(() => {
    return CROPS.filter((c) => {
      if (cropFilter !== "all" && c.category !== cropFilter) return false;
      if (cropSearch.trim()) {
        const q = cropSearch.toLowerCase().trim();
        const match =
          c.name.toLowerCase().includes(q) ||
          (c.varieties && c.varieties.some((v) => v.toLowerCase().includes(q)));
        if (!match) return false;
      }
      return true;
    });
  }, [cropFilter, cropSearch]);

  const goNext = () => {
    const i = currentIndex + 1;
    if (i < STEPS.length) setStep(STEPS[i]);
  };

  const goBack = () => {
    if (step === "location") {
      if (locationSubStep === "search") {
        setLocationSubStep(county ? "map" : "intro");
        return;
      }
      if (locationSubStep === "map") {
        setLocationSubStep("intro");
        return;
      }
      router.back();
      return;
    }
    const i = currentIndex - 1;
    if (i >= 0) setStep(STEPS[i]);
  };

  const finishOnboarding = async () => {
    if (!token) return;
    setSaving(true);
    setSaveError(null);
    try {
      const finalLat = latitude || -0.3031;
      const finalLng = longitude || 36.08;
      const parsedAcres = parseFloat(exactAcres) || 3.5;

      // 1. Persist user profile + crops + mark onboarding complete in Postgres
      const userRes = await api.users.updateMe(
        {
          county: county || "Nakuru",
          subcounty: subcounty || "Njoro",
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
          size_acres: parsedAcres,
          primary_crops: selectedCrops,
        },
        token
      );

      // 3. Sync AuthContext so UI reflects real DB state
      updateUser(userRes.user);

      // 4. Navigate to dashboard
      router.replace("/home");
    } catch (err: any) {
      setSaveError(err.message || "Failed to save profile. Please check your connection.");
      setSaving(false);
    }
  };

  return (
    <div className="min-h-dvh bg-slate-50 dark:bg-slate-950 flex flex-col font-sans transition-colors duration-200">
      {/* Top Header & Progress Bar */}
      <div className="w-full max-w-2xl mx-auto px-5 pt-5 pb-3">
        {/* Step progress pills */}
        <div className="flex gap-2">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${
                i <= currentIndex
                  ? "bg-forest-800 dark:bg-emerald-500 shadow-xs"
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
            />
          ))}
        </div>

        {/* Navigation row */}
        <div className="flex items-center justify-between mt-3.5">
          <button
            type="button"
            onClick={goBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors py-1 px-2 -ml-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>{step === "location" && locationSubStep === "intro" ? "Back" : "Previous"}</span>
          </button>

          <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Step {currentIndex + 1} of {STEPS.length}
          </span>

          {/* Skip button for Step 1 location intro */}
          {step === "location" && locationSubStep === "intro" ? (
            <button
              type="button"
              onClick={handleSkipLocation}
              className="text-xs font-semibold text-forest-800 dark:text-emerald-400 hover:underline px-2.5 py-1 rounded-full border border-forest-200 dark:border-forest-800 bg-forest-50/50 dark:bg-forest-950/40"
            >
              Skip
            </button>
          ) : (
            <div className="w-12" />
          )}
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 w-full max-w-2xl mx-auto px-5 pb-8 flex flex-col page-enter" key={`${step}-${locationSubStep}`}>
        {/* ========================================================================= */}
        {/* STEP 1: LOCATION SELECTION FLOW (3-SCREEN EXPERIENCE)                     */}
        {/* ========================================================================= */}
        {step === "location" && (
          <div className="flex-1 flex flex-col justify-between">
            {/* SUB-SCREEN 1: INTRO ("Let's Set Your Location") */}
            {locationSubStep === "intro" && (
              <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                  {/* High-tech Radar Detection Loader (When active) */}
                  {detectingLocation ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-12 px-4 text-center">
                      <div className="relative w-64 h-64 flex items-center justify-center my-6">
                        {/* Concentric high-tech radar rings */}
                        <div className="absolute inset-0 rounded-full border border-emerald-500/20 dark:border-emerald-500/10" />
                        <div className="absolute inset-8 rounded-full border border-emerald-500/30 dark:border-emerald-500/20" />
                        <div className="absolute inset-16 rounded-full border border-emerald-500/40 dark:border-emerald-500/30" />
                        <div className="absolute inset-24 rounded-full border border-emerald-500/60 dark:border-emerald-500/40" />

                        {/* Sonar pulse wave effect */}
                        <div className="absolute inset-6 rounded-full bg-emerald-500/15 animate-radar-sonar" />
                        <div className="absolute inset-6 rounded-full bg-emerald-500/15 animate-radar-sonar-delay" />

                        {/* Rotating radar sweep beam */}
                        <div
                          className="absolute inset-2 rounded-full animate-radar-sweep pointer-events-none"
                          style={{
                            background:
                              "conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(16, 185, 129, 0.15) 320deg, rgba(16, 185, 129, 0.65) 360deg)",
                          }}
                        />

                        {/* Center glowing radar beacon */}
                        <div className="relative z-10 w-16 h-16 rounded-full bg-forest-900 border-2 border-emerald-400 text-white flex items-center justify-center shadow-xl shadow-emerald-950/40">
                          <svg className="w-7 h-7 text-emerald-300 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                        </div>
                      </div>

                      <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display mb-1.5">
                        Triangulating GPS Coordinates
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">
                        Locking precision geospatial coordinates for micro-climate calibration...
                      </p>

                      <div className="mt-5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-800 dark:text-emerald-300 shadow-2xs">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                        <span>Calibrating Kenya Agricultural Radar</span>
                      </div>
                    </div>
                  ) : (
                    /* Normal Intro Screen */
                    <div className="text-center flex flex-col items-center">
                      {/* Hero Illustration */}
                      <div className="relative w-full max-w-[280px] sm:max-w-[320px] mx-auto my-3 overflow-hidden rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
                        <img
                          src="/assets/location_flow_hero.png"
                          alt="Farm Location Illustration"
                          className="w-full h-56 sm:h-64 object-cover hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center">
                          <span className="text-[11px] font-bold text-white bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                            🌿 Kenya Precision Geospatial Grid
                          </span>
                        </div>
                      </div>

                      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-4 mb-2 font-display">
                        {isBuyer ? "Let's Set Your Trading Hub" : "Let's Set Your Location"}
                      </h1>
                      <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md mx-auto leading-relaxed mb-6">
                        {isBuyer
                          ? "We'll use your depot or warehouse location to recommend nearby farmer harvesting lots and regional freight routes."
                          : "We'll use your farm's location to deliver hyper-local soil pedology, micro-weather radar, and nearby verified buyer deals."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom CTA Buttons */}
                {!detectingLocation && (
                  <div className="space-y-3 mt-6">
                    {/* Primary Button: Use my current location */}
                    <button
                      type="button"
                      onClick={detectLocation}
                      className="w-full py-4 px-6 rounded-2xl bg-forest-800 hover:bg-forest-900 text-white font-bold text-base shadow-lg shadow-emerald-950/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                      </svg>
                      <span>Use my current location</span>
                    </button>

                    {/* Secondary Button: Enter manually */}
                    <button
                      type="button"
                      onClick={() => setLocationSubStep("search")}
                      className="w-full py-3.5 px-6 rounded-2xl border-2 border-forest-800/30 dark:border-emerald-600/40 text-forest-800 dark:text-emerald-400 hover:bg-forest-50 dark:hover:bg-slate-900 font-bold text-base active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                      <span>Enter manually</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* SUB-SCREEN 2: INTERACTIVE MAP VIEW ("Confirm Location") */}
            {locationSubStep === "map" && (
              <div className="flex-1 flex flex-col justify-between py-1 relative">
                {/* Map View Canvas Container */}
                <div className="relative w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md bg-slate-900">
                  <img
                    src="/assets/location_map_view.png"
                    alt="Kenya Satellite Map"
                    className="w-full h-full object-cover opacity-90 scale-105"
                  />

                  {/* Glassmorphic Top Controls */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <button
                      type="button"
                      onClick={() => setLocationSubStep("intro")}
                      className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>

                    <div className="pointer-events-auto px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>GPS Radar Calibrated</span>
                    </div>
                  </div>

                  {/* Center Glowing Emerald Pin Marker */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="relative flex items-center justify-center">
                      {/* Pulse waves radiating from pin tip */}
                      <div className="absolute w-20 h-20 rounded-full bg-emerald-400/30 animate-ping" />
                      <div className="absolute w-12 h-12 rounded-full bg-emerald-500/40 animate-pulse" />

                      {/* Emerald Map Pin Icon */}
                      <div className="relative z-10 -translate-y-4 filter drop-shadow-xl">
                        <div className="w-12 h-12 rounded-full bg-forest-800 border-2 border-white flex items-center justify-center text-white shadow-xl">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                          </svg>
                        </div>
                        {/* Pin pointer anchor */}
                        <div className="w-3 h-3 bg-forest-800 rotate-45 -mt-1.5 mx-auto border-r-2 border-b-2 border-white" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Re-center GPS button on bottom right */}
                  <button
                    type="button"
                    onClick={detectLocation}
                    className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-forest-800 dark:text-emerald-400 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                    title="Re-scan device GPS"
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="22" y1="12" x2="18" y2="12" />
                      <line x1="6" y1="12" x2="2" y2="12" />
                      <line x1="12" y1="6" x2="12" y2="2" />
                      <line x1="12" y1="22" x2="12" y2="18" />
                    </svg>
                  </button>
                </div>

                {/* Floating Bottom Card Sheet */}
                <div className="mt-3 p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl">
                  {/* Handle indicator */}
                  <div className="w-10 h-1 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-3" />

                  {/* Subtitle tag */}
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {isBuyer ? "Selected Trading Depot" : "Your Current Location"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLocationSubStep("search")}
                      className="p-1 text-slate-400 hover:text-forest-800 dark:hover:text-emerald-400 transition-colors"
                      title="Change location"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                  </div>

                  {/* Primary Location Name */}
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div>
                      <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">
                        {subcounty ? `${subcounty}, ` : ""}{county || "Nakuru County"}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Kenya Agricultural Belt • {county || "Nakuru"} Region
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLocationSubStep("search")}
                      className="text-xs font-bold text-forest-800 dark:text-emerald-400 bg-forest-50 dark:bg-forest-950/60 border border-forest-200 dark:border-forest-800 px-3 py-1.5 rounded-xl hover:bg-forest-100 transition-colors"
                    >
                      Change
                    </button>
                  </div>

                  {/* Coordinates Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[11px] font-mono font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                      GPS: {latitude ? latitude.toFixed(4) : "-0.3031"}°N, {longitude ? longitude.toFixed(4) : "36.0800"}°E
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg">
                      Highland Agro-Zone
                    </span>
                  </div>

                  {locationNotice && (
                    <p className="text-xs text-amber-700 dark:text-amber-400 mb-3 bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-xl border border-amber-200 dark:border-amber-800">
                      ℹ️ {locationNotice}
                    </p>
                  )}

                  {/* Big CTA: Confirm Location */}
                  <button
                    type="button"
                    onClick={goNext}
                    className="w-full py-4 px-6 rounded-2xl bg-forest-800 hover:bg-forest-900 text-white font-bold text-base shadow-lg shadow-emerald-950/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <span>Confirm Location</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            )}

            {/* SUB-SCREEN 3: SEARCH YOUR LOCATION */}
            {locationSubStep === "search" && (
              <div className="flex-1 flex flex-col justify-between py-2">
                <div>
                  {/* Top Bar with back arrow */}
                  <div className="flex items-center gap-3 mb-4">
                    <button
                      type="button"
                      onClick={() => setLocationSubStep(county ? "map" : "intro")}
                      className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 transition-colors"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="15 18 9 12 15 6" />
                      </svg>
                    </button>
                    <h1 className="text-xl font-extrabold text-slate-900 dark:text-white font-display">
                      Search Your Location
                    </h1>
                  </div>

                  {/* Search Input Box */}
                  <div className="relative mb-3">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                      type="text"
                      value={countySearch}
                      onChange={(e) => setCountySearch(e.target.value)}
                      placeholder="Search county or sub-county..."
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl pl-11 pr-10 py-3.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800 shadow-2xs transition-all"
                    />
                    {countySearch && (
                      <button
                        type="button"
                        onClick={() => setCountySearch("")}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs p-1"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* "Use my current location" Action Row */}
                  <button
                    type="button"
                    onClick={detectLocation}
                    className="w-full p-4 rounded-2xl bg-forest-50/70 dark:bg-forest-950/40 border border-forest-200/60 dark:border-forest-800/40 flex items-center justify-between mb-4 hover:bg-forest-100/70 transition-all text-left group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-forest-100 dark:bg-forest-900 flex items-center justify-center text-forest-800 dark:text-emerald-400 shrink-0">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                        </svg>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-forest-900 dark:text-emerald-300 block">
                          Use my current location
                        </span>
                        <span className="text-xs text-forest-700/80 dark:text-emerald-400/80">
                          Automatic GPS sensor lock
                        </span>
                      </div>
                    </div>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-forest-700 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>

                  {/* County List */}
                  <div className="space-y-1.5 max-h-[50vh] overflow-y-auto pr-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 px-1">
                      Kenya Counties & Agricultural Districts ({filteredCounties.length})
                    </p>

                    {filteredCounties.map((cName) => {
                      const coordData = KENYA_COUNTY_COORDINATES[cName];
                      const subText = coordData?.subcounties?.slice(0, 3).join(", ") || "Agricultural Zone";
                      const isSelected = county === cName;

                      return (
                        <button
                          key={cName}
                          type="button"
                          onClick={() => handleSelectCounty(cName)}
                          className={`w-full p-3.5 rounded-2xl border transition-all flex items-center justify-between text-left ${
                            isSelected
                              ? "bg-forest-800 text-white border-forest-800 shadow-sm"
                              : "bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                              isSelected ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                            }`}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>
                            </div>
                            <div>
                              <span className="font-bold text-sm block">
                                {cName} County
                              </span>
                              <span className={`text-[11px] line-clamp-1 ${
                                isSelected ? "text-emerald-100" : "text-slate-400 dark:text-slate-500"
                              }`}>
                                {subText}
                              </span>
                            </div>
                          </div>

                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={isSelected ? "text-white" : "text-slate-400"}>
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </button>
                      );
                    })}

                    {filteredCounties.length === 0 && (
                      <div className="py-8 text-center text-slate-400 text-sm">
                        No county or subcounty found matching &ldquo;{countySearch}&rdquo;
                      </div>
                    )}
                  </div>
                </div>

                {/* Subcounty optional input */}
                {county && (
                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                      Sub-County / Ward / Area (Optional)
                    </label>
                    <input
                      type="text"
                      value={subcounty}
                      onChange={(e) => setSubcounty(e.target.value)}
                      placeholder="e.g. Cherangany, Mwea, Njoro, Limuru"
                      className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-forest-800"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 2: FARM SIZE / SOURCING CAPACITY (WITH KEYBOARD NUMERIC INPUT)       */}
        {/* ========================================================================= */}
        {step === "farm_size" && (
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1.5 font-display">
                {isBuyer ? "Monthly Sourcing Volume" : "How big is your farm?"}
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-5 leading-relaxed">
                {isBuyer
                  ? "Enter your average monthly procurement volume. This matches you directly with farmer clusters and harvest schedules."
                  : "Type your exact acreage or pick a category. This calibrates seed rates, fertilizer dosages, and harvest yield models."}
              </p>

              {/* FARMER FLOW: ACREAGE KEYBOARD INPUT + STEPPER */}
              {!isBuyer ? (
                <>
                  {/* Interactive Numeric Stepper & Direct Keypad Input Card */}
                  <div className="p-5 rounded-3xl bg-gradient-to-b from-forest-50/70 to-white dark:from-slate-900 dark:to-slate-900 border-2 border-forest-200/80 dark:border-forest-800/60 shadow-sm mb-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-extrabold text-forest-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <line x1="6" y1="8" x2="6" y2="8" />
                          <line x1="10" y1="8" x2="10" y2="8" />
                          <line x1="14" y1="8" x2="14" y2="8" />
                          <line x1="18" y1="8" x2="18" y2="8" />
                          <line x1="6" y1="12" x2="6" y2="12" />
                          <line x1="18" y1="12" x2="18" y2="12" />
                          <line x1="7" y1="16" x2="17" y2="16" />
                        </svg>
                        Exact Farm Acreage (Keyboard Input)
                      </span>
                      <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                        Type or Step
                      </span>
                    </div>

                    {/* Stepper + Input Display */}
                    <div className="flex items-center justify-center gap-4 py-3">
                      {/* Decrement Button */}
                      <button
                        type="button"
                        onClick={() => {
                          const cur = parseFloat(exactAcres) || 1;
                          const next = Math.max(0.25, cur - (cur > 5 ? 1 : 0.5));
                          handleAcresChange(next.toString());
                        }}
                        className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-all shadow-xs"
                      >
                        −
                      </button>

                      {/* Direct Keyboard Input */}
                      <div className="flex items-baseline justify-center gap-1.5 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border-2 border-forest-700/30 dark:border-emerald-500/40 shadow-inner">
                        <input
                          type="number"
                          step="0.1"
                          min="0.1"
                          max="10000"
                          value={exactAcres}
                          onChange={(e) => handleAcresChange(e.target.value)}
                          className="w-28 text-center text-3xl sm:text-4xl font-extrabold text-forest-900 dark:text-emerald-400 bg-transparent outline-none font-display"
                        />
                        <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider">
                          Acres
                        </span>
                      </div>

                      {/* Increment Button */}
                      <button
                        type="button"
                        onClick={() => {
                          const cur = parseFloat(exactAcres) || 1;
                          const next = cur + (cur >= 5 ? 1 : 0.5);
                          handleAcresChange(next.toString());
                        }}
                        className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xl font-bold hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-95 transition-all shadow-xs"
                      >
                        +
                      </button>
                    </div>

                    {/* Quick Increment Preset Chips */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-2 pt-3 border-t border-forest-100 dark:border-slate-800">
                      {[
                        { label: "+0.5 Ac", add: 0.5 },
                        { label: "+1 Ac", add: 1 },
                        { label: "+5 Ac", add: 5 },
                        { label: "+10 Ac", add: 10 },
                        { label: "1 Acre", set: 1 },
                        { label: "5 Acres", set: 5 },
                      ].map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => {
                            if (chip.set) {
                              handleAcresChange(chip.set.toString());
                            } else if (chip.add) {
                              const cur = parseFloat(exactAcres) || 0;
                              handleAcresChange((cur + chip.add).toString());
                            }
                          }}
                          className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-forest-700 hover:text-forest-800 dark:hover:text-emerald-400 transition-all shadow-2xs"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>

                    {/* Dynamic Agronomic Calculation Summary Bar */}
                    <div className="mt-3.5 p-3 rounded-2xl bg-white/90 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Estimated Maize Yield
                        </span>
                        <span className="font-extrabold text-forest-800 dark:text-emerald-400 text-sm">
                          ~{(Math.max(0.25, parseFloat(exactAcres) || 1) * 35).toFixed(0)} Bags (90kg)
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Seed Requirement
                        </span>
                        <span className="font-bold text-slate-700 dark:text-slate-200 text-xs">
                          ~{(Math.max(0.25, parseFloat(exactAcres) || 1) * 10).toFixed(0)} kg Hybrid Seed
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Farm Size Bracket Selector Cards */}
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
                    Or Select Farm Scale Bracket
                  </label>
                  <div className="space-y-2.5">
                    {FARM_SIZES.map((size) => (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => handleSelectFarmBracket(size.id)}
                        className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 text-left active:scale-[0.99] ${
                          farmSize === size.id
                            ? "border-forest-800 dark:border-emerald-500 bg-forest-50/60 dark:bg-slate-900 shadow-sm"
                            : "border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-200 dark:hover:border-slate-700"
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          farmSize === size.id ? "bg-forest-800 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                        }`}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <line x1="3" y1="9" x2="21" y2="9" />
                            <line x1="9" y1="21" x2="9" y2="9" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <span className="font-bold text-slate-900 dark:text-white text-sm block">{size.label}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{size.description}</span>
                        </div>
                        {farmSize === size.id && (
                          <div className="w-6 h-6 rounded-full bg-forest-800 dark:bg-emerald-500 text-white flex items-center justify-center shrink-0 text-xs">
                            ✓
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                /* BUYER FLOW: MONTHLY PROCUREMENT TONNAGE INPUT */
                <>
                  <div className="p-5 rounded-3xl bg-gradient-to-b from-emerald-50/70 to-white dark:from-slate-900 dark:to-slate-900 border-2 border-emerald-200/80 dark:border-emerald-800/60 shadow-sm mb-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-extrabold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="1" y="3" width="15" height="13" />
                          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                          <circle cx="5.5" cy="18.5" r="2.5" />
                          <circle cx="18.5" cy="18.5" r="2.5" />
                        </svg>
                        Purchasing Capacity (Keyboard Input)
                      </span>
                      <span className="text-xs font-bold text-slate-400 dark:text-slate-500">
                        Metric Tonnes / Mo
                      </span>
                    </div>

                    {/* Stepper + Input */}
                    <div className="flex items-center justify-center gap-4 py-3">
                      <button
                        type="button"
                        onClick={() => {
                          const cur = parseFloat(sourcingVolume) || 5;
                          const next = Math.max(0.5, cur - (cur > 10 ? 5 : 1));
                          handleVolumeChange(next.toString());
                        }}
                        className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xl font-bold hover:bg-slate-100 active:scale-95 shadow-xs"
                      >
                        −
                      </button>

                      <div className="flex items-baseline justify-center gap-1.5 px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 border-2 border-emerald-600/40 shadow-inner">
                        <input
                          type="number"
                          step="1"
                          min="0.5"
                          max="50000"
                          value={sourcingVolume}
                          onChange={(e) => handleVolumeChange(e.target.value)}
                          className="w-28 text-center text-3xl sm:text-4xl font-extrabold text-emerald-700 dark:text-emerald-400 bg-transparent outline-none font-display"
                        />
                        <span className="text-xs sm:text-sm font-bold text-slate-500 uppercase tracking-wider">
                          Tonnes
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const cur = parseFloat(sourcingVolume) || 5;
                          const next = cur + (cur >= 10 ? 5 : 1);
                          handleVolumeChange(next.toString());
                        }}
                        className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xl font-bold hover:bg-slate-100 active:scale-95 shadow-xs"
                      >
                        +
                      </button>
                    </div>

                    {/* Quick Presets */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-2 pt-3 border-t border-emerald-100 dark:border-slate-800">
                      {[
                        { label: "+2 Tonnes", add: 2 },
                        { label: "+5 Tonnes", add: 5 },
                        { label: "+20 Tonnes", add: 20 },
                        { label: "+50 Tonnes", add: 50 },
                        { label: "10T (Canter)", set: 10 },
                        { label: "28T (Trailer)", set: 28 },
                      ].map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => {
                            if (chip.set) handleVolumeChange(chip.set.toString());
                            else if (chip.add) {
                              const cur = parseFloat(sourcingVolume) || 0;
                              handleVolumeChange((cur + chip.add).toString());
                            }
                          }}
                          className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-600 transition-all shadow-2xs"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>

                    {/* Logistics Calculation Bar */}
                    <div className="mt-3.5 p-3 rounded-2xl bg-white/90 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Equivalent in 90kg Bags
                        </span>
                        <span className="font-extrabold text-emerald-700 dark:text-emerald-400 text-sm">
                          ~{Math.round((parseFloat(sourcingVolume) || 1) * 11.11).toLocaleString()} Bags
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">
                          Recommended Vehicle
                        </span>
                        <span className="font-bold text-slate-700 dark:text-slate-200 text-xs">
                          {(parseFloat(sourcingVolume) || 1) <= 3
                            ? "Pickup / 3T Canter"
                            : (parseFloat(sourcingVolume) || 1) <= 12
                            ? "7T–10T Isuzu FSR"
                            : "28T Semi-Trailer"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Volume Brackets */}
                  <div className="space-y-2.5">
                    {BUYER_VOLUME_BRACKETS.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleSelectBuyerBracket(b.id)}
                        className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center gap-4 text-left active:scale-[0.99] ${
                          buyerVolumeBracket === b.id
                            ? "border-emerald-600 bg-emerald-50/60 dark:bg-slate-900 shadow-sm"
                            : "border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900/60"
                        }`}
                      >
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          buyerVolumeBracket === b.id ? "bg-emerald-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                        }`}>
                          📦
                        </div>
                        <div className="flex-1">
                          <span className="font-bold text-slate-900 dark:text-white text-sm block">{b.label}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{b.desc}</span>
                        </div>
                        {buyerVolumeBracket === b.id && (
                          <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 text-xs">
                            ✓
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Next CTA */}
            <button
              onClick={goNext}
              className="w-full bg-forest-800 hover:bg-forest-900 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 active:scale-[0.99] transition-all mt-6 flex items-center justify-center gap-2"
            >
              <span>{isBuyer ? "Continue to Commodities" : "Continue to Crop Selection"}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 3: CROP / COMMODITY SELECTION                                        */}
        {/* ========================================================================= */}
        {step === "crops" && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="flex-1 flex flex-col min-h-0">
              <div className="flex items-center justify-between mt-1 mb-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                  {isBuyer ? "Which commodities do you buy?" : "What do you grow?"}
                </h1>
                <span className="text-xs font-extrabold text-forest-800 dark:text-emerald-400 bg-forest-100 dark:bg-forest-950/80 border border-forest-200 dark:border-forest-800 px-3 py-1 rounded-full shadow-2xs">
                  {selectedCrops.length} Selected
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-xs mb-3 leading-relaxed">
                {isBuyer
                  ? "Select the primary agricultural value chains you trade. We will notify you when verified farmers list matching harvest lots."
                  : "Select all crops you grow or plan to plant. Each unlocks specialized disease diagnostics, weather alerts, and buyer matches."}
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
                  placeholder="Search 50+ Kenya crops (e.g. Maize, Tomatoes, Coffee, Beans)..."
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800 transition-all shadow-2xs"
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
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    cropFilter === "all"
                      ? "bg-forest-800 text-white shadow-xs"
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100"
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
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        cropFilter === cat.id
                          ? "bg-forest-800 text-white shadow-xs"
                          : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100"
                      }`}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Crop Grid */}
              <div className="flex-1 overflow-y-auto pr-1 max-h-[48vh] sm:max-h-[52vh]">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-1">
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
                      className="text-xs text-forest-800 dark:text-emerald-400 font-bold underline mt-1"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Next CTA */}
            <button
              onClick={goNext}
              disabled={selectedCrops.length === 0}
              className="w-full bg-forest-800 hover:bg-forest-900 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 active:scale-[0.99] transition-all disabled:opacity-40 mt-4 flex items-center justify-center gap-2"
            >
              <span>Continue with {selectedCrops.length} {isBuyer ? "Commodities" : "Crops"}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 4: SUMMARY & CELEBRATORY FARM PASSPORT                               */}
        {/* ========================================================================= */}
        {step === "summary" && (
          <div className="flex-1 flex flex-col justify-between">
            <div>
              {/* Header */}
              <div className="text-center mb-5">
                <div className="w-16 h-16 rounded-full bg-forest-100 dark:bg-emerald-950 border-2 border-forest-300 dark:border-emerald-700 mx-auto flex items-center justify-center text-2xl shadow-md mb-2">
                  ✨
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
                  You&apos;re All Set!
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed mt-1">
                  Your Kenya digital agricultural passport is ready. Everything is calibrated for your local region.
                </p>
              </div>

              {/* CELEBRATORY PASSPORT CARD */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-forest-900 via-forest-800 to-emerald-950 text-white p-5 sm:p-6 shadow-2xl border border-emerald-600/40 mb-4">
                {/* Subtle Guilloche / Watermark Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(#22c55e_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

                {/* Passport Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-emerald-700/50 pb-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-lg">
                      🇰🇪
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-emerald-300 uppercase tracking-widest block">
                        AGRIGENIUS VERIFIED NETWORK
                      </span>
                      <h3 className="font-extrabold text-white text-sm font-display">
                        {isBuyer ? "Wholesale Buyer Trading Passport" : "Kenya Digital Farm Passport"}
                      </h3>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                </div>

                {/* Member Profile Row */}
                <div className="relative z-10 flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-semibold text-emerald-300/80 uppercase tracking-wider block">
                      Account Holder
                    </span>
                    <p className="text-base font-extrabold text-white">
                      {user?.full_name || "AgriGenius Member"}
                    </p>
                    <p className="text-xs text-emerald-200/80 font-mono">
                      {user?.phone_number || "+254 700 000 000"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-semibold text-emerald-300/80 uppercase tracking-wider block">
                      Role Verification
                    </span>
                    <span className="inline-block text-xs font-bold text-white bg-forest-950/80 border border-emerald-600/60 px-2.5 py-1 rounded-lg">
                      {isBuyer ? "Commercial Buyer" : "Registered Producer"}
                    </span>
                  </div>
                </div>

                {/* 3 Core Metric Tiles */}
                <div className="relative z-10 grid grid-cols-3 gap-2 py-3 border-t border-b border-emerald-700/50 mb-4 text-center">
                  {/* Location Tile */}
                  <div className="p-2 rounded-xl bg-forest-950/50 border border-emerald-800/40">
                    <span className="text-[10px] font-bold text-emerald-300 uppercase block">
                      Location
                    </span>
                    <p className="font-extrabold text-white text-xs truncate mt-0.5">
                      {county || "Nakuru"}
                    </p>
                    <span className="text-[9px] text-emerald-200/70 block truncate">
                      {subcounty || "Central Hub"}
                    </span>
                  </div>

                  {/* Operational Scale */}
                  <div className="p-2 rounded-xl bg-forest-950/50 border border-emerald-800/40">
                    <span className="text-[10px] font-bold text-emerald-300 uppercase block">
                      {isBuyer ? "Volume" : "Farm Scale"}
                    </span>
                    <p className="font-extrabold text-white text-xs truncate mt-0.5">
                      {isBuyer ? `${sourcingVolume} Tonnes` : `${exactAcres} Acres`}
                    </p>
                    <span className="text-[9px] text-emerald-200/70 block truncate">
                      {isBuyer ? "Monthly Sourcing" : "Active Parcel"}
                    </span>
                  </div>

                  {/* Portfolio */}
                  <div className="p-2 rounded-xl bg-forest-950/50 border border-emerald-800/40">
                    <span className="text-[10px] font-bold text-emerald-300 uppercase block">
                      {isBuyer ? "Commodities" : "Crops"}
                    </span>
                    <p className="font-extrabold text-white text-xs truncate mt-0.5">
                      {selectedCrops.length} Active
                    </p>
                    <span className="text-[9px] text-emerald-200/70 block truncate">
                      AI Monitored
                    </span>
                  </div>
                </div>

                {/* Selected Crops Showcase Gallery */}
                <div className="relative z-10">
                  <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block mb-2">
                    {isBuyer ? "Sourced Value Chains" : "Crops in Production"}
                  </span>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto no-scrollbar">
                    {selectedCrops.map((id) => {
                      const crop = CROPS.find((c) => c.id === id);
                      return crop ? (
                        <div
                          key={id}
                          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/70 border border-emerald-600/40 text-xs font-semibold text-white"
                        >
                          <img
                            src={crop.image}
                            alt={crop.name}
                            className="w-4 h-4 rounded-full object-cover"
                          />
                          <span>{crop.name}</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              </div>

              {/* Calibration Checklist */}
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 mb-2">
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Micro-Weather Radar:</strong> Calibrated to {county || "Nakuru"} Doppler feed</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Soil & Diagnostic AI:</strong> Tuned for {subcounty || county || "Highland"} agro-zone</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <span className="text-emerald-500 font-bold">✓</span>
                  <span><strong>Marketplace Matching:</strong> Connected to verified {isBuyer ? "farmer clusters" : "wholesale buyers"}</span>
                </div>
              </div>

              {saveError && (
                <div className="p-3 mb-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold text-center">
                  ⚠️ {saveError}
                </div>
              )}
            </div>

            {/* Launch CTA */}
            <button
              onClick={finishOnboarding}
              disabled={saving}
              className="w-full bg-forest-800 hover:bg-forest-900 text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/25 active:scale-[0.99] transition-all disabled:opacity-60 flex items-center justify-center gap-2 mt-4"
            >
              {saving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Configuring Your Farm Profile…</span>
                </>
              ) : (
                <>
                  <span>{isBuyer ? "Launch Wholesale Trading Hub" : "Start Farming with AgriGenius"}</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
