"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import { CROPS, KENYA_COUNTIES, LISTING_UNITS } from "@/lib/data/crops";

export default function CreateBuyerDemandPage() {
  const router = useRouter();
  const [cropType, setCropType] = useState("Maize");
  const [variety, setVariety] = useState("");
  const [minQuantity, setMinQuantity] = useState("100");
  const [maxQuantity, setMaxQuantity] = useState("500");
  const [unit, setUnit] = useState("bag_90kg");
  const [targetPrice, setTargetPrice] = useState("3900");
  const [county, setCounty] = useState("Nairobi");
  const [pickupRadius, setPickupRadius] = useState("50");
  const [requiredBy, setRequiredBy] = useState("2026-10-31");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/marketplace");
      }, 2000);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Post Buyer Purchase Demand"
          subtitle="Broadcast your wholesale crop requirements to verified farmers across Kenya"
          showBack={true}
        />

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs mt-6">
          {success ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 font-display">
                Buyer Demand Published!
              </h2>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Farmers within your pickup radius will be alerted on their dashboard and SMS. Redirecting to marketplace...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Crop & Variety */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Crop Specifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Crop Name
                    </label>
                    <select
                      value={cropType}
                      onChange={(e) => setCropType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                    >
                      {CROPS.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Acceptable Variety / Moisture
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Dry white grain (<13.5%)"
                      value={variety}
                      onChange={(e) => setVariety(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                    />
                  </div>
                </div>
              </div>

              {/* Quantity and Target Price */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Quantity & Pricing
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Min Qty
                    </label>
                    <input
                      type="number"
                      value={minQuantity}
                      onChange={(e) => setMinQuantity(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-forest-600"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Max Qty
                    </label>
                    <input
                      type="number"
                      value={maxQuantity}
                      onChange={(e) => setMaxQuantity(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-forest-600"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Unit
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full px-2.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50"
                    >
                      {LISTING_UNITS.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.shortLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Target Buying Price per Unit (KES)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 font-medium text-xs">
                      KES
                    </div>
                    <input
                      type="number"
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                      className="w-full pl-12 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl font-bold focus:ring-2 focus:ring-forest-600"
                      placeholder="3800"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Location & Radius */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Pickup & Timeline
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Primary Depot / Location
                    </label>
                    <select
                      value={county}
                      onChange={(e) => setCounty(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50"
                    >
                      {KENYA_COUNTIES.map((c) => (
                        <option key={c} value={c}>
                          {c} County
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5">
                      Pickup Radius (km)
                    </label>
                    <input
                      type="number"
                      value={pickupRadius}
                      onChange={(e) => setPickupRadius(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl"
                      placeholder="50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1.5">
                    Produce Required By
                  </label>
                  <input
                    type="date"
                    value={requiredBy}
                    onChange={(e) => setRequiredBy(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-forest-800 hover:bg-forest-900 disabled:opacity-60 text-white font-medium py-3 rounded-xl shadow-sm transition-all text-sm flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Publishing Demand via PostGIS...</span>
                  ) : (
                    <span>Broadcast Buyer Demand</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
