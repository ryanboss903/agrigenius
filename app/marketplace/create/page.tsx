"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import { CROPS, CROP_CATEGORIES, KENYA_COUNTIES, CropCategory } from "@/lib/data/crops";
import InstagramHeader from "@/components/navigation/InstagramHeader";

const BENCHMARKS: Record<string, { price: number; unit: string; low: number; high: number }> = {
  maize: { price: 3850, unit: "90kg bag", low: 3600, high: 4100 },
  tomatoes: { price: 4200, unit: "crate", low: 3900, high: 4600 },
  potatoes: { price: 3900, unit: "50kg bag", low: 3500, high: 4300 },
  onions: { price: 5200, unit: "90kg bag", low: 4800, high: 5600 },
  beans: { price: 7800, unit: "90kg bag", low: 7400, high: 8200 },
  cabbage: { price: 55, unit: "head", low: 45, high: 70 },
  kale: { price: 1500, unit: "bag", low: 1300, high: 1800 },
  avocado: { price: 95, unit: "kg", low: 80, high: 110 },
  bananas: { price: 1200, unit: "bunch", low: 1000, high: 1400 },
  coffee: { price: 14800, unit: "50kg parchment", low: 14000, high: 15500 },
  tea: { price: 320, unit: "kg green leaf", low: 280, high: 360 },
  green_grams: { price: 8500, unit: "90kg bag", low: 8000, high: 9200 },
  carrots: { price: 3200, unit: "bag", low: 2800, high: 3600 },
  wheat: { price: 4100, unit: "90kg bag", low: 3800, high: 4400 },
  rice: { price: 6500, unit: "50kg bag", low: 6000, high: 7200 },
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

const DRAFT_KEY = "agri_produce_draft";

export default function CreateListingPage() {
  const router = useRouter();
  const { token, user } = useAuth();

  // Separate inputs for Camera (capture) vs Gallery (files)
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form Fields
  const [selectedCropId, setSelectedCropId] = useState<string>("maize");
  const [variety, setVariety] = useState<string>("H614D Highland White");
  const [customCropName, setCustomCropName] = useState<string>("");
  const [imagePreview, setImagePreview] = useState<string>(
    CROPS[0]?.image || "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80"
  );
  const [imageUploaded, setImageUploaded] = useState<boolean>(false);
  const [quantity, setQuantity] = useState<number>(50);
  const [unit, setUnit] = useState<string>("bag_90kg");
  const [askingPrice, setAskingPrice] = useState<number>(3850);
  const [grade, setGrade] = useState<string>("Grade 1 (Export & Millers)");
  const [county, setCounty] = useState<string>(user?.county || "Trans Nzoia");
  const [subcounty, setSubcounty] = useState<string>(user?.subcounty || "Central");
  const [availableUntil, setAvailableUntil] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split("T")[0];
  });
  const [description, setDescription] = useState<string>("");

  // Step 1 Search & Filter States
  const [searchCrop, setSearchCrop] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [autoSelectedFromProfile, setAutoSelectedFromProfile] = useState<boolean>(false);

  // Draft Management State
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(false);
  const [draftBannerDismissed, setDraftBannerDismissed] = useState<boolean>(false);
  const [draftToast, setDraftToast] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check saved draft on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.selectedCropId) {
          setHasSavedDraft(true);
        }
      }
    } catch (e) {}
  }, []);

  // Pre-select crop based on onboarding profile
  useEffect(() => {
    if (user?.crops_grown && user.crops_grown.length > 0 && !hasSavedDraft) {
      const userCropRaw = String(user.crops_grown[0]).toLowerCase().trim();
      const matched = CROPS.find(
        (c) =>
          c.id.toLowerCase() === userCropRaw ||
          c.name.toLowerCase().includes(userCropRaw) ||
          userCropRaw.includes(c.id.toLowerCase())
      );
      if (matched) {
        setSelectedCropId(matched.id);
        setVariety(matched.varieties?.[0] || "Standard Local");
        setImagePreview(matched.image);
        if (BENCHMARKS[matched.id]) {
          setAskingPrice(BENCHMARKS[matched.id].price);
        }
        setAutoSelectedFromProfile(true);
      }
    }
  }, [user, hasSavedDraft]);

  // Pre-fill location from onboarding profile
  useEffect(() => {
    if (user?.county) setCounty(user.county);
    if (user?.subcounty) setSubcounty(user.subcounty);
  }, [user]);

  // Autosave to local draft
  useEffect(() => {
    try {
      const draftData = {
        selectedCropId,
        variety,
        customCropName,
        imagePreview,
        quantity,
        unit,
        askingPrice,
        grade,
        county,
        subcounty,
        availableUntil,
        description,
        step,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draftData));
    } catch (e) {}
  }, [
    selectedCropId,
    variety,
    customCropName,
    imagePreview,
    quantity,
    unit,
    askingPrice,
    grade,
    county,
    subcounty,
    availableUntil,
    description,
    step,
  ]);

  const resumeDraft = () => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const d = JSON.parse(saved);
        if (d.selectedCropId) setSelectedCropId(d.selectedCropId);
        if (d.variety) setVariety(d.variety);
        if (d.customCropName) setCustomCropName(d.customCropName);
        if (d.imagePreview) setImagePreview(d.imagePreview);
        if (d.quantity) setQuantity(d.quantity);
        if (d.unit) setUnit(d.unit);
        if (d.askingPrice) setAskingPrice(d.askingPrice);
        if (d.grade) setGrade(d.grade);
        if (d.county) setCounty(d.county);
        if (d.subcounty) setSubcounty(d.subcounty);
        if (d.availableUntil) setAvailableUntil(d.availableUntil);
        if (d.description) setDescription(d.description);
        if (d.step) setStep(d.step);
        setDraftBannerDismissed(true);
        showDraftToast("Draft restored successfully!");
      }
    } catch (e) {}
  };

  const discardDraft = () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
      setHasSavedDraft(false);
      setDraftBannerDismissed(true);
    } catch (e) {}
  };

  const showDraftToast = (msg: string) => {
    setDraftToast(msg);
    setTimeout(() => setDraftToast(null), 3000);
  };

  const saveDraftManually = () => {
    showDraftToast("Progress saved to drafts!");
  };

  // Filter crops for Step 1
  const filteredCrops = useMemo(() => {
    return CROPS.filter((c) => {
      if (selectedCategory !== "all" && c.category !== selectedCategory) {
        return false;
      }
      if (searchCrop.trim()) {
        const q = searchCrop.toLowerCase();
        const matchesName = c.name.toLowerCase().includes(q);
        const matchesCategory = c.category.toLowerCase().includes(q);
        const matchesVariety = c.varieties?.some((v) => v.toLowerCase().includes(q));
        if (!matchesName && !matchesCategory && !matchesVariety) return false;
      }
      return true;
    });
  }, [searchCrop, selectedCategory]);

  const currentCropObj = CROPS.find((c) => c.id === selectedCropId);
  const benchmark = BENCHMARKS[selectedCropId] || {
    price: 3800,
    unit: "unit",
    low: 3400,
    high: 4200,
  };

  const handleCropSelect = (cropId: string) => {
    setSelectedCropId(cropId);
    setAutoSelectedFromProfile(false);
    const crop = CROPS.find((c) => c.id === cropId);
    if (crop) {
      setVariety(crop.varieties?.[0] || "Standard Local");
      if (!imageUploaded) {
        setImagePreview(crop.image);
      }
      if (BENCHMARKS[cropId]) {
        setAskingPrice(BENCHMARKS[cropId].price);
        if (BENCHMARKS[cropId].unit.includes("crate")) setUnit("crate");
        else if (BENCHMARKS[cropId].unit.includes("50kg")) setUnit("bag_50kg");
        else if (BENCHMARKS[cropId].unit.includes("kg")) setUnit("kg");
        else if (BENCHMARKS[cropId].unit.includes("bunch")) setUnit("bunch");
        else setUnit("bag_90kg");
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
      description:
        description ||
        `Freshly harvested ${cropName} (${variety}) from ${county}. Quality inspected and ready for collection.`,
      image_url: imagePreview,
      image: imagePreview,
      farmer_name: user?.full_name || "Verified Local Producer",
      farmer_phone: user?.phone_number || "+254712345678",
      farmer_verified: Boolean(
        user?.verified ||
        (typeof window !== "undefined" && localStorage.getItem("farmers_user_verified") === "true")
      ),
      farmerVerified: Boolean(
        user?.verified ||
        (typeof window !== "undefined" && localStorage.getItem("farmers_user_verified") === "true")
      ),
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

      // Clear draft upon successful publish
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch (e) {}

      // Redirect immediately to the new produce details page
      router.push(`/marketplace/${createdId}`);
    } catch (err: any) {
      console.warn("Failed to push remote listing, saved locally:", err);
      try {
        const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
        const fallbackId = `local-${Date.now()}`;
        local.unshift({
          id: fallbackId,
          ...listingPayload,
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("farmers_local_listings", JSON.stringify(local));
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch (e) {}
        router.push(`/marketplace/${fallbackId}`);
      } catch {
        setError(err.message || "Failed to publish listing.");
        setSubmitting(false);
      }
    }
  };

  // Benchmark difference calculation
  const diffFromBenchmark = askingPrice - benchmark.price;
  const percentDiff = Math.round((diffFromBenchmark / benchmark.price) * 100);

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32">
      {/* 1. UNIVERSAL APP TOP NAVBAR */}
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />

      {/* Hidden native file inputs: Camera vs Gallery */}
      <input
        type="file"
        ref={cameraInputRef}
        accept="image/*"
        capture="environment"
        onChange={handleImageFileChange}
        className="hidden"
      />
      <input
        type="file"
        ref={galleryInputRef}
        accept="image/*"
        onChange={handleImageFileChange}
        className="hidden"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-3">
        {/* Toast feedback */}
        {draftToast && (
          <div className="fixed top-20 right-5 z-50 bg-[#14532d] text-white px-4 py-2.5 rounded-2xl shadow-lg text-xs font-bold animate-fade-in flex items-center gap-2">
            <span>✓</span>
            <span>{draftToast}</span>
          </div>
        )}

        {/* Saved Draft Resume Banner */}
        {hasSavedDraft && !draftBannerDismissed && (
          <div className="mb-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <span className="text-xl">📝</span>
              <div>
                <p className="text-xs font-black text-emerald-950">You have an unfinished draft listing</p>
                <p className="text-[11px] text-emerald-700">Continue from where you left off or start fresh</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={resumeDraft}
                className="px-3.5 py-1.5 rounded-xl bg-[#14532d] text-white text-xs font-bold shadow-xs active:scale-95 transition-all"
              >
                Resume Draft
              </button>
              <button
                type="button"
                onClick={discardDraft}
                className="px-3 py-1.5 rounded-xl bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 text-xs font-bold active:scale-95 transition-all"
              >
                Start Fresh
              </button>
            </div>
          </div>
        )}

        {/* Top Navigation & Draft Controls */}
        <div className="flex items-center justify-between py-2 mb-3">
          <Link
            href="/marketplace"
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 active:scale-95 transition-all"
            aria-label="Back to Marketplace"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={saveDraftManually}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#14532d] shadow-2xs active:scale-95 transition-all"
            >
              Save Draft
            </button>
            <span className="text-xs font-black text-slate-500 uppercase tracking-wider bg-slate-100 px-2.5 py-1 rounded-xl">
              Step {step} of 4
            </span>
          </div>
        </div>

        {/* Progress Step Bar */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { num: 1, label: "Crop" },
            { num: 2, label: "Photo" },
            { num: 3, label: "Pricing" },
            { num: 4, label: "Location" },
          ].map((s) => (
            <div key={s.num} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-all ${
                  s.num <= step ? "bg-[#14532d]" : "bg-slate-200"
                }`}
              />
              <span className={`text-[10px] font-bold block ${s.num === step ? "text-[#14532d]" : "text-slate-400"}`}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {error && (
          <div className="mb-4 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-2xl font-bold">
            {error}
          </div>
        )}

        {/* ────────────────────── STEP 1: CROP & VARIETY (COMPREHENSIVE CATALOG) ────────────────────── */}
        {step === 1 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                Select Your Crop
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Choose the harvest you want to sell on the national exchange
              </p>
            </div>

            {/* Profile Auto-Selection Notification */}
            {autoSelectedFromProfile && (
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-base">🌾</span>
                  <p className="text-xs font-bold text-emerald-900">
                    Pre-selected from your farm profile:{" "}
                    <strong className="text-emerald-950 font-black">{currentCropObj?.name}</strong>
                  </p>
                </div>
                <span className="text-[10px] text-emerald-700 font-bold bg-white px-2 py-0.5 rounded-lg border border-emerald-200 shrink-0">
                  Profile Matched
                </span>
              </div>
            )}

            {/* Live Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search across 35+ Kenyan crops (e.g. Maize, Tomatoes, Avocado)..."
                value={searchCrop}
                onChange={(e) => setSearchCrop(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] transition-all font-medium"
              />
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </div>

            {/* Category Quick Filter Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
                  selectedCategory === "all"
                    ? "bg-[#14532d] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All Crops ({CROPS.length})
              </button>
              {CROP_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 transition-all ${
                    selectedCategory === cat.id
                      ? "bg-[#14532d] text-white shadow-2xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Crop Cards with Accurate Photos */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
              {filteredCrops.map((c) => {
                const isSelected = selectedCropId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCropSelect(c.id)}
                    className={`p-2.5 rounded-2xl border text-left transition-all active:scale-95 flex items-center gap-2.5 group ${
                      isSelected
                        ? "border-[#14532d] bg-emerald-50/70 text-[#14532d] ring-2 ring-[#14532d]/25 shadow-2xs"
                        : "border-slate-200/90 hover:border-slate-300 bg-white text-slate-800"
                    }`}
                  >
                    <div className="w-11 h-11 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60">
                      <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-black truncate block leading-tight">{c.name}</span>
                      <span className="text-[10px] text-slate-400 capitalize block truncate">
                        {c.category.replace("_", " ")}
                      </span>
                    </div>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-[#14532d] text-white flex items-center justify-center text-[10px] shrink-0">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Variety Selector */}
            {currentCropObj?.varieties && currentCropObj.varieties.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-slate-100">
                <label className="text-xs font-bold text-slate-700 block">
                  Select {currentCropObj.name} Variety
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {currentCropObj.varieties.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariety(v)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        variety === v
                          ? "bg-[#14532d] text-white shadow-2xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full bg-[#14532d] hover:bg-emerald-900 text-white font-black py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all mt-4"
            >
              Continue to Photos →
            </button>
          </div>
        )}

        {/* ────────────────────── STEP 2: PHOTO & QUALITY SPECIFICATIONS ────────────────────── */}
        {step === 2 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                Harvest Photo
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Upload clear produce photos or take a live camera shot of your crop
              </p>
            </div>

            {/* Image Preview Box */}
            <div className="relative h-64 w-full rounded-3xl overflow-hidden border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center group shadow-2xs">
              <img src={imagePreview} alt="Produce preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="px-3.5 py-2 bg-white rounded-xl text-xs font-bold text-slate-800 shadow-md hover:bg-slate-100"
                >
                  Change Photo
                </button>
              </div>
            </div>

            {/* Separate Actions: Camera vs Gallery */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="py-3 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 border border-emerald-200/80 active:scale-95 transition-all shadow-2xs"
              >
                <svg className="w-4 h-4 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Take Photo (Camera)</span>
              </button>

              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                className="py-3 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-2xl text-xs flex items-center justify-center gap-2 border border-slate-200/80 active:scale-95 transition-all shadow-2xs"
              >
                <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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
                className="w-2/3 bg-[#14532d] hover:bg-emerald-900 text-white font-bold py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all"
              >
                Quantity & Pricing →
              </button>
            </div>
          </div>
        )}

        {/* ────────────────────── STEP 3: QUANTITY & LIVE MARKET BENCHMARK ────────────────────── */}
        {step === 3 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                Quantity & Asking Price
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Enter your available volume and farm-gate target price
              </p>
            </div>

            {/* Live Wholesale Market Benchmark Widget with Visual Comparison Graph */}
            <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-900 font-mono">
                    Kenya Wholesale Market Benchmark
                  </span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white text-emerald-800 border border-emerald-200">
                  {currentCropObj?.name || "Produce"}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-medium">Prevailing Average:</p>
                  <p className="text-lg font-black text-slate-900">
                    KES {benchmark.price.toLocaleString()}{" "}
                    <span className="text-xs font-normal text-slate-500">/{benchmark.unit}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500 font-medium">Wholesale Range:</p>
                  <p className="text-xs font-bold text-slate-700">
                    KES {benchmark.low.toLocaleString()} – {benchmark.high.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Visual Price Comparison Indicator Bar */}
              <div className="space-y-1 pt-1">
                <div className="w-full h-2.5 rounded-full bg-slate-200 relative overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      percentDiff < -5
                        ? "bg-blue-600"
                        : percentDiff > 10
                        ? "bg-amber-500"
                        : "bg-emerald-600"
                    }`}
                    style={{
                      width: `${Math.min(100, Math.max(15, 50 + percentDiff * 2))}%`,
                    }}
                  />
                </div>
                <div className="flex justify-between text-[10px] font-bold text-slate-500">
                  <span>Fast Sale (Low)</span>
                  <span className={percentDiff === 0 ? "text-emerald-700 font-black" : ""}>Average</span>
                  <span>Premium (High)</span>
                </div>
              </div>

              <p className="text-[11px] text-emerald-900 font-medium">
                {percentDiff < -5 ? (
                  <span>🔵 <strong>{Math.abs(percentDiff)}% below market average:</strong> Fast sale anticipated for bulk wholesale.</span>
                ) : percentDiff > 10 ? (
                  <span>🟡 <strong>{percentDiff}% above market average:</strong> Suited for Grade 1 export or sorted harvest.</span>
                ) : (
                  <span>🟢 <strong>Fair farm-gate benchmark:</strong> Well-aligned with prevailing Kenya wholesale prices.</span>
                )}
              </p>
            </div>

            {/* Inputs: Quantity & Unit */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">Available Quantity</label>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-black text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">Unit Package</label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-bold text-slate-800"
                >
                  {UNIT_OPTIONS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Inputs: Asking Price & Grade */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">Asking Price (KES)</label>
                <input
                  type="number"
                  min={1}
                  step={50}
                  value={askingPrice}
                  onChange={(e) => setAskingPrice(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-black text-slate-900"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">Produce Grade</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-bold text-slate-800"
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
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">Estimated Total Revenue:</span>
              <span className="text-base font-black text-[#14532d]">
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
                className="w-2/3 bg-[#14532d] hover:bg-emerald-900 text-white font-bold py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all"
              >
                Location & Dates →
              </button>
            </div>
          </div>
        )}

        {/* ────────────────────── STEP 4: LOCATION, DATES & PUBLISH ────────────────────── */}
        {step === 4 && (
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                Farm Location & Collection
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Where buyers can collect the harvest, and pickup deadlines
              </p>
            </div>

            {/* 1-Tap Use Farm Location Button */}
            {user && (user.county || user.subcounty) && (
              <button
                type="button"
                onClick={() => {
                  if (user.county) setCounty(user.county);
                  if (user.subcounty) setSubcounty(user.subcounty);
                  showDraftToast("Location synced with farm profile!");
                }}
                className="w-full py-2.5 px-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/90 text-emerald-900 text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-2xs"
              >
                <svg className="w-3.5 h-3.5 text-emerald-700 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>
                  Use My Farm Profile Location:{" "}
                  <strong>{user.subcounty ? `${user.subcounty}, ` : ""}{user.county || "Kenya"}</strong>
                </span>
              </button>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">County</label>
                <select
                  value={county}
                  onChange={(e) => setCounty(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-bold text-slate-800"
                >
                  {KENYA_COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">Sub-County / Area</label>
                <input
                  type="text"
                  placeholder="e.g. Cherangany, Mwea"
                  value={subcounty}
                  onChange={(e) => setSubcounty(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-medium"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-700 block">Available Until</label>
                {/* Date presets */}
                <div className="flex items-center gap-1">
                  {[7, 14, 30].map((days) => (
                    <button
                      key={days}
                      type="button"
                      onClick={() => {
                        const d = new Date();
                        d.setDate(d.getDate() + days);
                        setAvailableUntil(d.toISOString().split("T")[0]);
                      }}
                      className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-600"
                    >
                      +{days}d
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="date"
                value={availableUntil}
                onChange={(e) => setAvailableUntil(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-bold text-slate-800"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">Harvest & Storage Notes</label>
              <textarea
                rows={3}
                placeholder="e.g. Sun-dried to <13.5% moisture, bagged in hermetic bags ready for vehicle loading."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#14532d] font-medium placeholder:text-slate-400"
              />
            </div>

            {/* Direct WhatsApp Contact Notice */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-2.5">
              <span className="text-lg">💬</span>
              <p className="text-[11px] text-slate-600 font-medium leading-snug">
                Buyers will contact you directly via WhatsApp / phone:{" "}
                <strong className="text-slate-900 font-bold">{user?.phone_number || "+254712345678"}</strong>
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
                className="w-2/3 bg-[#14532d] hover:bg-emerald-900 disabled:opacity-50 text-white font-black py-3.5 rounded-2xl shadow-sm text-xs sm:text-sm active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Publishing Harvest...</span>
                  </>
                ) : (
                  <span>Publish to Marketplace 🚀</span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
