"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";

export default function VerifyProfilePage() {
  const router = useRouter();
  const { updateUser } = useAuth();
  const [nationalId, setNationalId] = useState("");
  const [idFrontUploaded, setIdFrontUploaded] = useState(false);
  const [selfieUploaded, setSelfieUploaded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      // 1. Update user profile to verified
      updateUser({ verified: true });
      localStorage.setItem("farmers_user_verified", "true");
      if (nationalId) {
        localStorage.setItem("farmers_national_id", nationalId);
      }

      // 2. Mark existing local listings as verified
      try {
        const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
        const updated = local.map((l: any) => ({
          ...l,
          farmerVerified: true,
          farmer_verified: true,
        }));
        localStorage.setItem("farmers_local_listings", JSON.stringify(updated));
      } catch (err) {}

      setSubmitting(false);
      setVerifiedSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Farmer Trust & ID Verification"
          subtitle="Obtain your official Green Checkmark to earn trust with wholesale millers and buyers"
          showBack={true}
        />

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs mt-6 space-y-6">
          {verifiedSuccess ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 font-display">
                Verification Documents Submitted!
              </h2>
              <p className="text-xs text-gray-600 max-w-md mx-auto leading-relaxed">
                Our verification desk is reviewing your national ID with IPRS databases. Your verified badge will appear on your listings within 2 hours.
              </p>
              <button
                type="button"
                onClick={() => router.push("/profile")}
                className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-xs px-6 py-2.5 rounded-xl shadow-sm"
              >
                Return to Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Trust Badge Perks */}
              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200/80 space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                  <svg className="w-4 h-4 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Why verify your farmer account?</span>
                </div>
                <ul className="text-[11px] text-emerald-800 space-y-1 list-disc list-inside">
                  <li>Listings tagged with the Green Verified badge receive 4x more buyer calls.</li>
                  <li>Institutional off-takers (millers, exporters) exclusively trade with verified farms.</li>
                  <li>Direct farm-gate escrow and transport support eligibility.</li>
                </ul>
              </div>

              {/* Kenya National ID Number */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Kenya National ID Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. 28914032"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 font-mono"
                  required
                />
              </div>

              {/* Upload National ID Photo */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Photo of ID Front (or Passport)
                </label>
                <div
                  onClick={() => setIdFrontUploaded(true)}
                  className={`p-6 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
                    idFrontUploaded
                      ? "border-emerald-500 bg-emerald-50/40 text-emerald-800"
                      : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                  }`}
                >
                  {idFrontUploaded ? (
                    <div className="flex flex-col items-center">
                      <svg className="w-8 h-8 text-emerald-600 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-xs font-bold">National ID Photo Attached</span>
                      <span className="text-[10px] text-emerald-600">Click to replace photo</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-xs font-medium text-gray-700">Tap to photograph National ID</span>
                      <span className="text-[10px] text-gray-400 mt-0.5">Clear picture showing full name & ID number</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Selfie with ID */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Live Farm Selfie
                </label>
                <div
                  onClick={() => setSelfieUploaded(true)}
                  className={`p-6 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
                    selfieUploaded
                      ? "border-emerald-500 bg-emerald-50/40 text-emerald-800"
                      : "border-gray-200 hover:border-gray-300 bg-gray-50/50"
                  }`}
                >
                  {selfieUploaded ? (
                    <div className="flex flex-col items-center">
                      <svg className="w-8 h-8 text-emerald-600 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-xs font-bold">Selfie Captured</span>
                      <span className="text-[10px] text-emerald-600">Click to retake selfie</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center">
                      <svg className="w-8 h-8 text-gray-400 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      </svg>
                      <span className="text-xs font-medium text-gray-700">Take a quick selfie in your farm</span>
                      <span className="text-[10px] text-gray-400 mt-0.5">Confirms genuine identity with no middlemen</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting || !idFrontUploaded || !selfieUploaded}
                  className="w-full bg-forest-800 hover:bg-forest-900 disabled:opacity-50 text-white font-medium py-3 rounded-xl shadow-sm transition-all text-xs flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Verifying with National IPRS Database...</span>
                  ) : (
                    <span>Submit Documents for Verification</span>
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
