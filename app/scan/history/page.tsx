"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";

interface ScanHistoryItem {
  id: string;
  image_url: string;
  crop_type: string;
  diagnosis: string;
  confidence_score: number;
  status: "confirmed" | "uncertain" | "pending_review";
  created_at: string;
}

export default function ScanHistoryPage() {
  const { token } = useAuth();
  const [scans, setScans] = useState<ScanHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    (async () => {
      try {
        setLoading(true);
        const data = await api.scans.history(token);
        if (isMounted) {
          setScans(data.scans || []);
        }
      } catch (err: any) {
        console.error("[SCAN HISTORY ERROR]:", err);
        if (isMounted) setError(err.message || "Failed to load past scans.");
      } finally {
        if (isMounted) setLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [token]);

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32 pt-3">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Crop Scan Records"
          subtitle="Chronological diagnostic history across your farm fields"
          showBack={true}
          rightAction={
            <Link
              href="/scan"
              className="bg-forest-800 hover:bg-forest-900 text-white font-medium text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 shadow-2xs"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Scan</span>
            </Link>
          }
        />

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-12 flex flex-col items-center justify-center space-y-3">
            <div className="w-10 h-10 border-4 border-forest-800 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs text-gray-500 font-medium">Fetching scans from database...</p>
          </div>
        ) : scans.length === 0 ? (
          <div className="mt-12 text-center py-12 px-4 bg-white rounded-3xl border border-gray-200/80 shadow-2xs">
            <div className="w-16 h-16 rounded-full bg-forest-50 text-forest-700 flex items-center justify-center mx-auto text-2xl mb-3">
              🌱
            </div>
            <h3 className="text-sm font-bold text-gray-900">No Crop Scans Recorded Yet</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Use the AI scanner whenever you notice discoloration, spots, or wilting on your crops for instant diagnosis and treatments.
            </p>
            <Link
              href="/scan"
              className="inline-flex items-center gap-1.5 mt-4 bg-forest-800 hover:bg-forest-900 text-white font-semibold text-xs px-4 py-2.5 rounded-xl shadow-xs transition-all"
            >
              <span>Take Your First Scan</span>
              <span>→</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3 mt-6">
            {scans.map((scan) => {
              const confidencePct = Math.round(
                (scan.confidence_score > 1 ? scan.confidence_score : scan.confidence_score * 100) * 10
              ) / 10;
              const dateFormatted = new Date(scan.created_at).toLocaleDateString("en-KE", {
                month: "short",
                day: "numeric",
                year: "numeric",
              });

              return (
                <div
                  key={scan.id}
                  className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-2xs flex items-center justify-between gap-4 hover:border-gray-300 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={scan.image_url}
                        alt={scan.crop_type}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback if media endpoint fails
                          (e.target as HTMLImageElement).src = "/assets/scan_mln.png";
                        }}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-gray-900 capitalize truncate">
                          {scan.crop_type}
                        </h3>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                            scan.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-800"
                              : scan.status === "pending_review"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {scan.status === "confirmed"
                            ? "Confirmed"
                            : scan.status === "pending_review"
                            ? "Under Review"
                            : "Uncertain"}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 font-medium mt-0.5 truncate">
                        {scan.diagnosis}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-gray-400 mt-1">
                        <span>{dateFormatted}</span>
                        <span>·</span>
                        <span className="font-mono">{confidencePct}% match</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/scan/result?scan_id=${scan.id}&crop=${encodeURIComponent(scan.crop_type)}`}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium px-3 py-2 rounded-xl transition-colors shrink-0"
                  >
                    View Report
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
