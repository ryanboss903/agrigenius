"use client";

import { useState } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import { detectRealLocation, type DetectedLocation } from "@/lib/utils/location";
import { api } from "@/lib/api/client";

interface LocationPillProps {
  className?: string;
  onDetected?: (loc: DetectedLocation) => void;
  compact?: boolean;
}

export default function LocationPill({ className = "", onDetected, compact = false }: LocationPillProps) {
  const { user, token, updateUser } = useAuth();
  const [detecting, setDetecting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const displayLocation =
    user?.subcounty && user?.county
      ? `${user.subcounty}, ${user.county}`
      : user?.county || "Detect Location";

  const handleDetect = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (detecting) return;

    setDetecting(true);
    setStatusMsg("Detecting...");

    try {
      const loc = await detectRealLocation();
      setStatusMsg(`✓ ${loc.county}`);

      // If user is authenticated, update database
      if (token) {
        try {
          await api.users.updateMe(
            {
              county: loc.county,
              subcounty: loc.subcounty,
              latitude: loc.latitude,
              longitude: loc.longitude,
            },
            token
          );

          await api.farms.updateMe(
            {
              latitude: loc.latitude,
              longitude: loc.longitude,
            },
            token
          );

          updateUser({
            county: loc.county,
            subcounty: loc.subcounty,
            latitude: loc.latitude,
            longitude: loc.longitude,
          });
        } catch (dbErr) {
          console.warn("Could not sync detected location to backend:", dbErr);
        }
      }

      if (onDetected) {
        onDetected(loc);
      }

      setTimeout(() => setStatusMsg(null), 3000);
    } catch (err: any) {
      setStatusMsg("Failed to detect");
      setTimeout(() => setStatusMsg(null), 3000);
    } finally {
      setDetecting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDetect}
      disabled={detecting}
      title="Click to detect your live location via GPS or network"
      className={`group flex items-center gap-1.5 transition-all duration-200 active:scale-95 ${
        compact
          ? "px-2.5 py-1 text-[11px] rounded-full bg-slate-100 hover:bg-forest-50 hover:text-forest-900 border border-slate-200/80 text-slate-700"
          : "px-3.5 py-1.5 text-xs font-semibold rounded-full bg-slate-100 hover:bg-forest-50 hover:border-forest-200 border border-slate-200/80 text-slate-700 shadow-2xs"
      } ${className}`}
    >
      {detecting ? (
        <svg
          className="animate-spin w-3 h-3 text-forest-700 shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <span className="text-forest-700 text-xs shrink-0 group-hover:scale-110 transition-transform">
          📍
        </span>
      )}

      <span className="truncate max-w-[140px] sm:max-w-[180px]">
        {statusMsg || displayLocation}
      </span>

      {!detecting && (
        <span className="hidden sm:inline-block text-[10px] text-forest-700 opacity-60 font-normal ml-0.5">
          (auto)
        </span>
      )}
    </button>
  );
}
