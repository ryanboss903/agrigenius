"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import { getCropFallbackImage } from "@/lib/data/crops";

export default function WizardStep5() {
  const router = useRouter();
  const { token, user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [wizardData, setWizardData] = useState({
    cropName: "Maize",
    variety: "H614D Highland White",
    image: getCropFallbackImage("Maize"),
    quantity: 50,
    unit: "90kg bag",
    askingPrice: 3800,
    grade: "Grade 1",
    county: "Trans Nzoia",
    subcounty: "Cherangany",
    availableFrom: "2026-09-25",
    availableUntil: "2026-10-25",
    latitude: 1.018,
    longitude: 35.006,
  });

  useEffect(() => {
    try {
      const c = JSON.parse(sessionStorage.getItem("farmers_wizard_crop") || "{}");
      const q = JSON.parse(sessionStorage.getItem("farmers_wizard_quantity") || "{}");
      const p = JSON.parse(sessionStorage.getItem("farmers_wizard_price") || "{}");
      const l = JSON.parse(sessionStorage.getItem("farmers_wizard_location") || "{}");

      setWizardData({
        cropName: c.cropName || "Maize",
        variety: c.variety || "H614D Highland White",
        image: c.image || getCropFallbackImage(c.cropName || "Maize"),
        quantity: q.quantity || 50,
        unit: q.unit || "bag_90kg",
        askingPrice: p.askingPrice || 3800,
        grade: p.grade || "Grade 1",
        county: l.county || "Trans Nzoia",
        subcounty: l.subcounty || "Cherangany",
        availableFrom: l.availableFrom || "2026-09-25",
        availableUntil: l.availableUntil || "2026-10-25",
        latitude: l.latitude || 1.018,
        longitude: l.longitude || 35.006,
      });
    } catch (e) {}
  }, []);

  const handleSubmit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      if (token) {
        await api.listings.create(
          {
            crop_type: wizardData.cropName,
            variety: wizardData.variety,
            quantity: Number(wizardData.quantity),
            unit: wizardData.unit,
            asking_price_per_unit: Number(wizardData.askingPrice),
            grade: wizardData.grade,
            county: wizardData.county,
            subcounty: wizardData.subcounty,
            available_from: wizardData.availableFrom,
            available_until: wizardData.availableUntil,
            latitude: Number(wizardData.latitude),
            longitude: Number(wizardData.longitude),
          },
          token
        );
      } else {
        // Fallback for unauthenticated preview: save locally
        const localListings = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
        localListings.unshift({
          id: `local-${Date.now()}`,
          crop_type: wizardData.cropName,
          variety: wizardData.variety,
          quantity: Number(wizardData.quantity),
          unit: wizardData.unit,
          asking_price_per_unit: Number(wizardData.askingPrice),
          grade: wizardData.grade,
          county: wizardData.county,
          subcounty: wizardData.subcounty,
          farmer_name: user?.full_name || "Samuel Kipchoge",
          farmer_verified: true,
          image_url: wizardData.image,
          available_until: wizardData.availableUntil,
          status: "active",
          type: "sell",
          created_at: new Date().toISOString(),
        });
        localStorage.setItem("farmers_local_listings", JSON.stringify(localListings));
      }

      setSubmitted(true);
      // Clean up wizard storage
      sessionStorage.removeItem("farmers_wizard_crop");
      sessionStorage.removeItem("farmers_wizard_quantity");
      sessionStorage.removeItem("farmers_wizard_price");
      sessionStorage.removeItem("farmers_wizard_location");
    } catch (err: any) {
      console.error("Submission failed:", err);
      setSubmitError(err.message || "Failed to publish listing. Please check connection.");
    } finally {
      setSubmitting(false);
    }
  };

  const totalPayout = wizardData.quantity * wizardData.askingPrice;

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Sell Produce — Step 5 of 5"
          subtitle="Review your listing summary before publishing to buyers"
          showBack={true}
        />

        {/* Wizard progress bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden my-4">
          <div className="bg-forest-800 h-full w-full transition-all duration-300" />
        </div>

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs space-y-6">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 font-display">
                Produce Listing Published!
              </h2>
              <p className="text-sm text-gray-600 max-w-sm mx-auto">
                Your produce has been indexed with PostGIS geography. Buyers in {wizardData.county} and millers will see your listing.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <button
                  type="button"
                  onClick={() => router.push("/marketplace/my-listings")}
                  className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-xs sm:text-sm px-6 py-2.5 rounded-xl shadow-sm"
                >
                  View My Listings
                </button>
                <button
                  type="button"
                  onClick={() => router.push("/marketplace")}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium text-xs sm:text-sm px-6 py-2.5 rounded-xl"
                >
                  Browse Marketplace
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Preview Card */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden bg-sand-50/50">
                <div className="relative h-44 w-full bg-gray-200">
                  <Image
                    src={wizardData.image}
                    alt={wizardData.cropName}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-forest-800 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    {wizardData.grade}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-xs px-3 py-1 rounded-lg font-bold">
                    KES {wizardData.askingPrice.toLocaleString()} / {wizardData.unit}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 font-display">
                        {wizardData.cropName}
                      </h3>
                      <p className="text-xs text-gray-500">{wizardData.variety}</p>
                    </div>
                    <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                      {wizardData.quantity} Units Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 pt-3 border-t border-gray-200/60">
                    <div>
                      <span className="text-gray-400 block text-[10px]">Location</span>
                      <span className="font-semibold text-gray-800">
                        {wizardData.county}, {wizardData.subcounty}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px]">Harvest Period</span>
                      <span className="font-semibold text-gray-800">
                        {wizardData.availableFrom} to {wizardData.availableUntil}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total payout */}
              <div className="p-4 bg-forest-50/80 rounded-2xl border border-forest-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-forest-900 block">
                    Total Estimated Gross Payout
                  </span>
                  <span className="text-[11px] text-forest-700">
                    Based on full sale of {wizardData.quantity} {wizardData.unit}s
                  </span>
                </div>
                <span className="text-xl font-bold text-forest-950">
                  KES {totalPayout.toLocaleString()}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex justify-between items-center border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => router.push("/marketplace/create/step-4")}
                  className="text-xs text-gray-600 hover:text-gray-900 font-medium px-4 py-2"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="bg-forest-800 hover:bg-forest-900 disabled:opacity-60 text-white font-medium text-sm px-6 py-3 rounded-xl shadow-sm transition-all flex items-center gap-2"
                >
                  {submitting ? (
                    <span>Publishing to PostGIS...</span>
                  ) : (
                    <>
                      <span>Confirm & Publish Listing</span>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
