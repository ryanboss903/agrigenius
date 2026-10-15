"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import { CROPS, KENYA_COUNTIES } from "@/lib/data/crops";

const BENCHMARKS: Record<string, { price: number; unit: string }> = {
  maize: { price: 3850, unit: "90kg bag" },
  tomatoes: { price: 4200, unit: "crate" },
  potatoes: { price: 4200, unit: "50kg bag" },
  onions: { price: 5200, unit: "90kg bag" },
  beans: { price: 7800, unit: "90kg bag" },
  cabbage: { price: 60, unit: "head" },
  kale: { price: 1500, unit: "bag" },
  avocado: { price: 95, unit: "kg" },
  banana: { price: 1200, unit: "bunch" },
  coffee: { price: 14500, unit: "90kg bag" },
};

const UNIT_OPTIONS = [
  { value: "bag_90kg", label: "90kg Bag" },
  { value: "bag_50kg", label: "50kg Bag" },
  { value: "crate", label: "Standard Crate" },
  { value: "kg", label: "Kilogram (kg)" },
  { value: "tonne", label: "Metric Tonne" },
  { value: "bunch", label: "Bunch / Head" },
];

const GRADE_OPTIONS = [
  "Grade 1 (Export & Millers)",
  "Grade 1 (Fresh Wholesale)",
  "Grade 2 (Commercial Market)",
  "Standard Farm-gate Quality",
];

export default function CreateListingPage() {
  const router = useRouter();
  const { token, user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form Fields
  const [selectedCropId, setSelectedCropId] = useState<string>("maize");
  const [variety, setVariety] = useState<string>("H614D Highland White");
  const [customCropName, setCustomCropName] = useState<string>("");
  const [imagePreview, setImagePreview] = useState<string>("/assets/barn_maize.png");
  const [imageUploaded, setImageUploaded] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(50);
  const [unit, setUnit] = useState<string>("bag_90kg");
  const [askingPrice, setAskingPrice] = useState<number>(3800);
  const [grade, setGrade] = useState<string>("Grade 1 (Export & Millers)");
  const [county, setCounty] = useState<string>(user?.county || "Trans Nzoia");
  const [subcounty, setSubcounty] = useState<string>("Central");
  const [availableUntil, setAvailableUntil] = useState<string>("2026-11-30");
  const [description, setDescription] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const currentCropObj = CROPS.find((c) => c.id === selectedCropId);
  const benchmark = BENCHMARKS[selectedCropId] || { price: 3500, unit: "unit" };

  const handleCropSelect = (cropId: string) => {
    setSelectedCropId(cropId);
    const crop = CROPS.find((c) => c.id === cropId);
    if (crop) {
      setVariety(crop.varieties?.[0] || "Standard Local");
      if (!imageUploaded) {
        setImagePreview(crop.image || "/assets/barn_maize.png");
      }
      if (BENCHMARKS[cropId]) {
        setAskingPrice(BENCHMARKS[cropId].price);
      }
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageUploaded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = async () => {
    setSubmitting(true);
    setError(null);

    const cropName = customCropName.trim() || currentCropObj?.name || "Produce";
    const listingPayload = {
      crop_type: cropName,
      variety: variety.trim() || "Standard Selection",
      quantity: Number(quantity) || 1,
      unit,
      asking_price_per_unit: Number(askingPrice) || 0,
      grade,
      county,
      subcounty,
      available_until: availableUntil,
      description: description || `Freshly harvested ${cropName} from ${county}. Inspected and ready for pickup.`,
      image_url: imagePreview,
      farmer_name: user?.full_name || "Verified Local Producer",
      farmer_phone: user?.phone_number || "+254712345678",
      farmer_verified: true,
      status: "active",
      type: "sell" as const,
    };

    try {
      let createdId = `lst-${Date.now()}`;
      if (token) {
        const res = await api.listings.create(listingPayload, token);
        if (res?.listing?.id) {
          createdId = res.listing.id;
        }
      }

      // Save locally to immediate browser store
      try {
        const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
        local.unshift({
          id: createdId,
          ...listingPayload,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("farmers_local_listings", JSON.stringify(local));
      } catch (e) {}

      // Redirect immediately to market feed
      router.push(`/marketplace/${createdId}`);
    } catch (err: any) {
      console.warn("Failed to push remote listing, saved locally:", err);
      // Fallback save locally
      try {
        const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
        const fallbackId = `local-${Date.now()}`;
        local.unshift({
          id: fallbackId,
          ...listingPayload,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("farmers_local_listings", JSON.stringify(local));
        router.push(`/marketplace/${fallbackId}`);
      } catch {
        setError(err.message || "Failed to publish listing.");
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32 pt-3">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Sleek Top Navigation */}
        <div className="flex items-center justify-between py-2 mb-4">
          <Link
            href="/marketplace"
            className="w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xs hover:shadow-xs hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 active:scale-95 transition-all"
            aria-label="Back to Marketplace"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Link>

          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Step {step} of 4
          </span>
        </div>

        {/* Progress Pill Bar */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all ${
                s <= step ? "bg-forest-800" : "bg-slate-200"
              }`}
            />
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl">
            {error}
          </div>
        )}

        {/* ────────────── STEP 1: CROP & VARIETY ────────────── */}
        {step === 1 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Select Your Crop
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Choose the harvest you want to sell on the national exchange
              </p>
            </div>

            {/* Quick Grid of Main Kenyan Crops */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {CROPS.slice(0, 9).map((c) => {
                const isSelected = selectedCropId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCropSelect(c.id)}
                    className={`p-3 rounded-2xl border text-left transition-all active:scale-95 flex items-center gap-2.5 ${
                      isSelected
                        ? "border-forest-800 bg-forest-50/70 text-forest-950 ring-2 ring-forest-800/20"
                        : "border-slate-200 bg-[#fafaf8] hover:border-slate-300 text-slate-800"
                    }`}
                  >
                    <span className="text-2xl">{(c as any).icon || "🌱"}</span>
                    <div className="min-w-0">
                      <p className="font-bold text-xs truncate">{c.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{c.category}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Crop Name if other */}
            <div className="space-y-1.5 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 block">
                Specific Variety
              </label>
              <input
                type="text"
                placeholder="e.g. H614D, Cal-J, Red Creole, Rosecoco"
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-medium"
              />
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full bg-forest-800 hover:bg-forest-900 text-white font-bold py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-95 transition-all mt-4"
            >
              <span>Continue to Produce Photo →</span>
            </button>
          </div>
        )}

        {/* ────────────── STEP 2: REAL PHOTO UPLOAD ────────────── */}
        {step === 2 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Upload Harvest Photo
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Real photos of your harvest dramatically increase buyer confidence and inquiries
              </p>
            </div>

            {/* Photo Preview Box */}
            <div className="relative h-60 w-full rounded-2xl overflow-hidden border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center group hover:border-forest-700 transition-colors">
              <img
                src={imagePreview}
                alt="Produce preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 bg-white rounded-xl text-xs font-bold text-slate-800 shadow-md hover:bg-slate-100"
                >
                  Change Photo
                </button>
              </div>
            </div>

            {/* Hidden native file input for camera / gallery */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              capture="environment"
              onChange={handleImageFileChange}
              className="hidden"
            />

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-3 px-3 bg-forest-50 hover:bg-forest-100 text-forest-800 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 border border-forest-200 active:scale-95 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Take Photo / Camera</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-3 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <span>Upload From Gallery</span>
              </button>
            </div>

            <div className="flex gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-1/3 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl text-xs transition-all"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-2/3 bg-forest-800 hover:bg-forest-900 text-white font-bold py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all"
              >
                Quantity & Pricing →
              </button>
            </div>
          </div>
        )}

        {/* ────────────── STEP 3: QUANTITY & PRICE BENCHMARK ────────────── */}
        {step === 3 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Quantity & Asking Price
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Enter your available volume and farm-gate target price
              </p>
            </div>

            {/* Live Wholesale Benchmark Badge */}
            <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                  Regional Market Benchmark
                </span>
                <p className="text-xs font-bold text-slate-900 mt-0.5">
                  KES {benchmark.price.toLocaleString()} /{benchmark.unit}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAskingPrice(benchmark.price)}
                className="px-3 py-1 bg-white text-emerald-800 text-[11px] font-bold rounded-xl border border-emerald-300 shadow-2xs hover:bg-emerald-50"
              >
                Match Rate
              </button>
            </div>

            {/* Quantity & Unit */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Available Quantity
                </label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-extrabold text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Unit Package
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-bold text-slate-800"
                >
                  {UNIT_OPTIONS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Asking Price & Grade */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Asking Price (KES)
                </label>
                <input
                  type="number"
                  min={10}
                  step={50}
                  value={askingPrice}
                  onChange={(e) => setAskingPrice(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-extrabold text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Produce Grade
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-bold text-slate-800"
                >
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Total Value Summary */}
            <div className="p-3.5 bg-[#fafaf8] rounded-2xl border border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Estimated Total Farm-gate Value:
              </span>
              <span className="text-base font-extrabold text-forest-900">
                KES {(quantity * askingPrice).toLocaleString()}
              </span>
            </div>

            <div className="flex gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-1/3 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl text-xs transition-all"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="w-2/3 bg-forest-800 hover:bg-forest-900 text-white font-bold py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all"
              >
                Location & Dates →
              </button>
            </div>
          </div>
        )}

        {/* ────────────── STEP 4: LOCATION & PUBLISH ────────────── */}
        {step === 4 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Farm Location & Availability
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Where buyers can collect the harvest, and pickup deadlines
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  County
                </label>
                <select
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-bold text-slate-800"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Sub-County / Area
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cherangany, Mwea"
                  value={subcounty}
                  onChange={(e) => setSubcounty(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Available Until
              </label>
              <input
                type="date"
                value={availableUntil}
                onChange={(e) => setAvailableUntil(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-bold text-slate-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">
                Brief Harvest Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. Sun-dried to <13.5% moisture, stored in sealed hermetic bags ready for trailer loading."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 font-medium placeholder:text-slate-400"
              />
            </div>

            {/* Verified Farmer Tag */}
            <div className="p-3.5 bg-forest-50/80 rounded-2xl border border-forest-100 flex items-center gap-2.5">
              <svg className="w-4 h-4 text-forest-800 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p className="text-[11px] text-forest-900 font-medium leading-snug">
                Your listing will be published under <strong>{user?.full_name || "Verified Local Producer"}</strong> with direct WhatsApp inquiry rails.
              </p>
            </div>

            <div className="flex gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-1/3 py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-2xl text-xs transition-all"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={submitting}
                className="w-2/3 bg-forest-800 hover:bg-forest-900 disabled:opacity-50 text-white font-extrabold py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Publishing Listing...</span>
                  </>
                ) : (
                  <span>Publish to Exchange 🚀</span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
