"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import LocationSelectorModal from "./LocationSelectorModal";
import type { DetectedLocation } from "@/lib/utils/location";

interface LocationPillProps {
  className?: string;
  onDetected?: (loc: DetectedLocation) => void;
  compact?: boolean;
}

export default function LocationPill({
  className = "",
  onDetected,
  compact = false,
}: LocationPillProps) {
  const { user } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  const displayLocation =
    user?.subcounty && user?.county
      ? `${user.subcounty}, ${user.county}`
      : user?.county
      ? `${user.county} County`
      : "Detect Location";

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        title="Tap to change farm location or auto-detect live GPS"
        className={`group flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
          compact
            ? "px-2.5 py-1 text-[11px] rounded-full bg-slate-100 hover:bg-forest-50 hover:text-forest-900 border border-slate-200/80 text-slate-700"
            : "px-3.5 py-1.5 text-xs font-semibold rounded-full bg-slate-100 hover:bg-forest-50 hover:border-forest-200 border border-slate-200/80 text-slate-700 shadow-2xs"
        } ${className}`}
      >
        <span className="text-emerald-700 dark:text-emerald-400 text-xs shrink-0 group-hover:scale-110 transition-transform">
          📍
        </span>

        <span className="truncate max-w-[140px] sm:max-w-[180px] font-bold">
          {displayLocation}
        </span>

        <svg
          className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:text-slate-500 shrink-0 ml-0.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <LocationSelectorModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onLocationSelected={(loc) => {
          if (onDetected) onDetected(loc);
        }}
      />
    </>
  );
}
