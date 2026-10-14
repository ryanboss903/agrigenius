"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import { KENYA_COUNTIES } from "@/lib/data/crops";
import { detectRealLocation } from "@/lib/utils/location";

export default function WizardStep4() {
  const router = useRouter();
  const [county, setCounty] = useState<string>("Trans Nzoia");
  const [subcounty, setSubcounty] = useState<string>("Cherangany");
  const [availableFrom, setAvailableFrom] = useState<string>("2026-09-25");
  const [availableUntil, setAvailableUntil] = useState<string>("2026-10-25");
  const [latitude, setLatitude] = useState<number>(1.018);
  const [longitude, setLongitude] = useState<number>(35.006);
  const [detectingGps, setDetectingGps] = useState<boolean>(false);
  const [gpsSuccess, setGpsSuccess] = useState<boolean>(false);

  useEffect(() => {
    const saved = sessionStorage.getItem("farmers_wizard_location");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.county) setCounty(parsed.county);
        if (parsed.subcounty) setSubcounty(parsed.subcounty);
        if (parsed.availableFrom) setAvailableFrom(parsed.availableFrom);
        if (parsed.availableUntil) setAvailableUntil(parsed.availableUntil);
        if (parsed.latitude) setLatitude(parsed.latitude);
        if (parsed.longitude) setLongitude(parsed.longitude);
      } catch (e) {}
    }
  }, []);

  const handleAutoDetectGPS = async () => {
    setDetectingGps(true);
    try {
      const loc = await detectRealLocation();
      setCounty(loc.county);
      setSubcounty(loc.subcounty);
      setLatitude(loc.latitude);
      setLongitude(loc.longitude);
      setGpsSuccess(true);
    } catch {
      // Graceful fallback to nearest county
      setGpsSuccess(false);
    } finally {
      setDetectingGps(false);
    }
  };

  const handleNext = () => {
    sessionStorage.setItem(
      "farmers_wizard_location",
      JSON.stringify({
        county,
        subcounty,
        availableFrom,
        availableUntil,
        latitude,
        longitude,
      })
    );
    router.push("/marketplace/create/step-5");
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Sell Produce — Step 4 of 5"
          subtitle="Set farm location for PostGIS buyer matching and harvest dates"
          showBack={true}
        />

        {/* Wizard progress bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden my-4">
          <div className="bg-forest-800 h-full w-4/5 transition-all duration-300" />
        </div>

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
          {/* GPS Auto Detect */}
          <div className="p-4 bg-forest-50/70 rounded-2xl border border-forest-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold text-forest-900 block">
                PostGIS Spatial Pinpoint
              </span>
              <p className="text-[11px] text-forest-700 mt-0.5">
                {gpsSuccess
                  ? `GPS Locked: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                  : "Allow GPS to match nearby wholesale trucks and buyers automatically"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAutoDetectGPS}
              disabled={detectingGps}
              className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shrink-0 transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{detectingGps ? "Detecting..." : gpsSuccess ? "✓ GPS Locked" : "Detect Location"}</span>
            </button>
          </div>

          {/* County and Subcounty */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider mb-1.5">
                County
              </label>
              <select
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
              >
                {KENYA_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c} County
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider mb-1.5">
                Sub-County / Area
              </label>
              <input
                type="text"
                placeholder="e.g. Cherangany, Kitale Central"
                value={subcounty}
                onChange={(e) => setSubcounty(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                required
              />
            </div>
          </div>

          {/* Date Window */}
          <div className="pt-4 border-t border-gray-100 space-y-3">
            <label className="block text-xs font-semibold text-gray-800 uppercase tracking-wider">
              Pickup & Availability Window
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs text-gray-500 mb-1">Available From (Ready Date)</span>
                <input
                  type="date"
                  value={availableFrom}
                  onChange={(e) => setAvailableFrom(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                  required
                />
              </div>

              <div>
                <span className="block text-xs text-gray-500 mb-1">Available Until (Expiry Date)</span>
                <input
                  type="date"
                  value={availableUntil}
                  onChange={(e) => setAvailableUntil(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                  required
                />
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="pt-6 flex justify-between items-center border-t border-gray-100">
            <button
              type="button"
              onClick={() => router.push("/marketplace/create/step-3")}
              className="text-xs text-gray-600 hover:text-gray-900 font-medium px-4 py-2"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <span>Next: Review & Submit</span>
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
