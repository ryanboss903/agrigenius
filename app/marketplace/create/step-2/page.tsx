"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import { LISTING_UNITS } from "@/lib/data/crops";

export default function WizardStep2() {
  const router = useRouter();
  const [quantity, setQuantity] = useState<number>(50);
  const [unit, setUnit] = useState<string>("bag_90kg");
  const [cropInfo, setCropInfo] = useState<{ cropName: string; variety: string }>({
    cropName: "Produce",
    variety: "",
  });

  useEffect(() => {
    const saved = sessionStorage.getItem("farmers_wizard_crop");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCropInfo({ cropName: parsed.cropName, variety: parsed.variety });
      } catch (e) {}
    }

    const savedQty = sessionStorage.getItem("farmers_wizard_quantity");
    if (savedQty) {
      try {
        const parsed = JSON.parse(savedQty);
        if (parsed.quantity) setQuantity(parsed.quantity);
        if (parsed.unit) setUnit(parsed.unit);
      } catch (e) {}
    }
  }, []);

  const handleNext = () => {
    sessionStorage.setItem(
      "farmers_wizard_quantity",
      JSON.stringify({
        quantity,
        unit,
      })
    );
    router.push("/marketplace/create/step-3");
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Sell Produce — Step 2 of 5"
          subtitle={`How much ${cropInfo.cropName} do you have available?`}
          showBack={true}
        />

        {/* Wizard progress bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden my-4">
          <div className="bg-forest-800 h-full w-2/5 transition-all duration-300" />
        </div>

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
          {/* Unit selection */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider">
              1. Choose Standard Packaging Unit
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {LISTING_UNITS.map((u) => {
                const isSelected = unit === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setUnit(u.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "border-forest-800 bg-forest-50/80 ring-2 ring-forest-700 shadow-2xs"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <span className="block text-sm font-bold text-gray-900">
                      {u.shortLabel}
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-0.5">
                      {u.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Numeric Quantity Stepper */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider">
              2. Total Quantity Available for Sale
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 10))}
                className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center text-xl font-bold text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
              >
                −
              </button>
              <div className="relative flex-1">
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full text-center font-bold text-2xl py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-forest-700"
                />
              </div>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 10)}
                className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center text-xl font-bold text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
              >
                +
              </button>
            </div>

            {/* Quick preset buttons */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[20, 50, 100, 250, 500].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setQuantity(preset)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                    quantity === preset
                      ? "bg-forest-800 text-white border-forest-800 font-medium"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {preset} units
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="pt-6 flex justify-between items-center border-t border-gray-100">
            <button
              type="button"
              onClick={() => router.push("/marketplace/create/step-1")}
              className="text-xs text-gray-600 hover:text-gray-900 font-medium px-4 py-2"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <span>Next: Price & Grade</span>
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
