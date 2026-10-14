"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";

export default function ReportSafetyPage() {
  const router = useRouter();
  const [issueType, setIssueType] = useState("fraud_buyer");
  const [reportedPhone, setReportedPhone] = useState("");
  const [listingRef, setListingRef] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Trust & Safety Center"
          subtitle="Report fraud, fake brokers, stolen produce, or quality disputes"
          showBack={true}
        />

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs mt-6">
          {submitted ? (
            <div className="text-center py-10 space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                ✓
              </div>
              <h2 className="text-lg font-bold text-gray-900 font-display">
                Report Received — Incident #{Math.floor(100000 + Math.random() * 900000)}
              </h2>
              <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                Our safety response team has flagged the reported account and is initiating investigation with local agricultural authorities.
              </p>
              <button
                onClick={() => router.push("/marketplace")}
                className="bg-forest-800 text-white text-xs font-medium px-5 py-2.5 rounded-xl shadow-xs mt-2"
              >
                Back to Marketplace
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Nature of Violation
                </label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                >
                  <option value="fraud_buyer">Buyer Failed to Pay / Cheque Bounced</option>
                  <option value="fake_seller">Fake Farmer / Non-Existent Produce</option>
                  <option value="substandard_quality">Produce Quality Below Stated Grade</option>
                  <option value="middleman_harassment">Aggressive Unlicensed Broker</option>
                  <option value="other">Other Safety Concern</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Reported Phone Number or User Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. +254 7XX XXX XXX or John Doe"
                  value={reportedPhone}
                  onChange={(e) => setReportedPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Produce Listing ID (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. lst-1"
                  value={listingRef}
                  onChange={(e) => setListingRef(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Incident Description & Evidence
                </label>
                <textarea
                  rows={4}
                  placeholder="Please describe what occurred in detail..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-red-700 hover:bg-red-800 text-white font-medium py-3 rounded-xl shadow-xs transition-all text-xs"
                >
                  Submit Incident Report
                </button>
              </div>

              {/* Emergency Hotline note */}
              <div className="text-center pt-2">
                <span className="text-[11px] text-gray-400">
                  Immediate Emergency Farm Security Helpline: <strong className="text-gray-700">0800 720 000 (Toll-Free)</strong>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
