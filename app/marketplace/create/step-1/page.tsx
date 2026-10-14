"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { CROPS, CROP_CATEGORIES, CropCategory } from "@/lib/data/crops";

export default function WizardStep1() {
  const router = useRouter();
  const [selectedCrop, setSelectedCrop] = useState<string>("maize");
  const [selectedCategory, setSelectedCategory] = useState<CropCategory | "all">("all");
  const [search, setSearch] = useState("");
  const [variety, setVariety] = useState("");

  useEffect(() => {
    // Load from sessionStorage if existing
    const saved = sessionStorage.getItem("farmers_wizard_crop");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.cropId) setSelectedCrop(parsed.cropId);
        if (parsed.variety) setVariety(parsed.variety);
      } catch (e) {}
    }
  }, []);

  const activeCropObj = CROPS.find((c) => c.id === selectedCrop);

  const filteredCrops = CROPS.filter((c) => {
    if (selectedCategory !== "all" && c.category !== selectedCategory) return false;
    if (search.trim()) {
      return c.name.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  });

  const handleNext = () => {
    sessionStorage.setItem(
      "farmers_wizard_crop",
      JSON.stringify({
        cropId: selectedCrop,
        cropName: activeCropObj?.name || selectedCrop,
        variety: variety || (activeCropObj?.varieties ? activeCropObj.varieties[0] : "Standard Quality"),
        image: activeCropObj?.image || "/assets/crop_maize.png",
      })
    );
    router.push("/marketplace/create/step-2");
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Sell Produce — Step 1 of 5"
          subtitle="Choose the crop and variety you have ready for market"
          showBack={true}
        />

        {/* Wizard progress bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden my-4">
          <div className="bg-forest-800 h-full w-1/5 transition-all duration-300" />
        </div>

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all ${
                selectedCategory === "all"
                  ? "bg-forest-900 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All Crops
            </button>
            {CROP_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all ${
                  selectedCategory === cat.id
                    ? "bg-forest-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search Kenya crops (e.g. Maize, Tomatoes, Coffee)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-4 pr-10 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
            />
          </div>

          {/* Crops Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-80 overflow-y-auto pr-1">
            {filteredCrops.map((crop) => {
              const isSelected = selectedCrop === crop.id;
              return (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => setSelectedCrop(crop.id)}
                  className={`p-3 rounded-2xl border text-left transition-all flex flex-col items-center text-center ${
                    isSelected
                      ? "border-forest-800 bg-forest-50/80 ring-2 ring-forest-700 shadow-2xs"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden mb-2 bg-gray-50">
                    <Image src={crop.image} alt={crop.name} fill className="object-cover" />
                  </div>
                  <span className="text-xs font-bold text-gray-900 line-clamp-1">
                    {crop.name}
                  </span>
                  <span className="text-[10px] text-gray-500 capitalize">
                    {crop.category.replace("_", " ")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Variety selection */}
          {activeCropObj && (
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <label className="block text-xs font-semibold text-gray-800">
                Specify {activeCropObj.name} Variety / Strain
              </label>

              {activeCropObj.varieties && activeCropObj.varieties.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeCropObj.varieties.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariety(v)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        variety === v
                          ? "bg-forest-800 text-white border-forest-800 font-medium"
                          : "bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              )}

              <input
                type="text"
                placeholder="Or type custom variety..."
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
              />
            </div>
          )}

          {/* Navigation Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <span>Next: Quantity & Units</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
