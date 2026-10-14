"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";

export default function WizardStep3() {
  const router = useRouter();
  const [askingPrice, setAskingPrice] = useState<number>(3800);
  const [grade, setGrade] = useState<string>("Grade 1");
  const [quantity, setQuantity] = useState<number>(50);
  const [unit, setUnit] = useState<string>("bag_90kg");

  useEffect(() => {
    const savedQty = sessionStorage.getItem("farmers_wizard_quantity");
    if (savedQty) {
      try {
        const parsed = JSON.parse(savedQty);
        if (parsed.quantity) setQuantity(parsed.quantity);
        if (parsed.unit) setUnit(parsed.unit);
      } catch (e) {}
    }

    const savedPrice = sessionStorage.getItem("farmers_wizard_price");
    if (savedPrice) {
      try {
        const parsed = JSON.parse(savedPrice);
        if (parsed.askingPrice) setAskingPrice(parsed.askingPrice);
        if (parsed.grade) setGrade(parsed.grade);
      } catch (e) {}
    }
  }, []);

  const handleNext = () => {
    sessionStorage.setItem(
      "farmers_wizard_price",
      JSON.stringify({
        askingPrice,
        grade,
      })
    );
    router.push("/marketplace/create/step-4");
  };

  const estimatedTotal = quantity * askingPrice;

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Sell Produce — Step 3 of 5"
          subtitle="Set your farm-gate asking price and select quality grade"
          showBack={true}
        />

        {/* Wizard progress bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden my-4">
          <div className="bg-forest-800 h-full w-3/5 transition-all duration-300" />
        </div>

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
          {/* Quality Grade selection */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider">
              1. Produce Quality Grade
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: "Grade 1",
                  title: "Grade 1 (Premium)",
                  desc: "Uniform size, sorted, dry (<13.5% moisture), spotless",
                },
                {
                  id: "Grade 2",
                  title: "Grade 2 (Standard)",
                  desc: "Good market quality, slight color or size variation",
                },
                {
                  id: "Grade 3",
                  title: "Grade 3 (Processing)",
                  desc: "Suitable for animal feed, flour milling, or processing",
                },
              ].map((g) => {
                const isSelected = grade === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGrade(g.id)}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? "border-forest-800 bg-forest-50/80 ring-2 ring-forest-700 shadow-2xs"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <span className="block text-xs font-bold text-gray-900">
                      {g.title}
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-1 leading-normal">
                      {g.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing input */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider">
              2. Asking Price per Unit (KES)
            </label>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 font-bold text-base">
                KES
              </div>
              <input
                type="number"
                min={10}
                step={50}
                value={askingPrice}
                onChange={(e) => setAskingPrice(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full pl-16 pr-4 py-3 text-2xl font-bold text-gray-900 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-forest-700"
              />
            </div>

            {/* Neon Market Price Guidance Card */}
            <div className="bg-forest-50/70 rounded-2xl p-4 border border-forest-100 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-forest-100 flex items-center justify-center text-forest-800 shrink-0 mt-0.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <span className="text-xs font-bold text-forest-900 block">
                  PostGIS Price Index (Neon Live Observations)
                </span>
                <p className="text-xs text-forest-700 mt-0.5">
                  Current regional average for this crop & grade is between{" "}
                  <span className="font-bold text-forest-900">KES 3,500 – 4,000</span>. Listings priced within range sell 3x faster.
                </p>
              </div>
            </div>

            {/* Estimated Total Calculation */}
            <div className="bg-sand-50 rounded-2xl p-4 border border-gray-200/80 flex items-center justify-between">
              <div>
                <span className="text-[11px] text-gray-500 uppercase tracking-wider block">
                  Estimated Gross Payout ({quantity} units)
                </span>
                <span className="text-xs text-emerald-700 font-medium">0% Commission · 100% Yours</span>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-gray-900">
                  KES {estimatedTotal.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="pt-6 flex justify-between items-center border-t border-gray-100">
            <button
              type="button"
              onClick={() => router.push("/marketplace/create/step-2")}
              className="text-xs text-gray-600 hover:text-gray-900 font-medium px-4 py-2"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <span>Next: Location & Dates</span>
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
