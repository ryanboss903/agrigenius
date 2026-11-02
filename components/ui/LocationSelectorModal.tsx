"use client";

import { useState, useMemo, useEffect } from "react";
import { useAuth } from "@/lib/auth/AuthContext";
import {
  KENYA_COUNTY_COORDINATES,
  KENYA_ZONES,
  detectRealLocation,
  saveCachedLocation,
  type DetectedLocation,
} from "@/lib/utils/location";
import { api } from "@/lib/api/client";

interface LocationSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLocationSelected?: (loc: DetectedLocation) => void;
}

export default function LocationSelectorModal({
  isOpen,
  onClose,
  onLocationSelected,
}: LocationSelectorModalProps) {
  const { user, token, updateUser } = useAuth();
  const [detecting, setDetecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedZone, setSelectedZone] = useState("All Kenya");
  const [expandedCounty, setExpandedCounty] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    text: string;
    type: "success" | "error" | "info";
  } | null>(null);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Current displayed location
  const currentCounty = user?.county || "Trans Nzoia";
  const currentSubcounty = user?.subcounty || "";

  // Filtered counties by search and zone
  const filteredCounties = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return Object.entries(KENYA_COUNTY_COORDINATES).filter(([name, data]) => {
      // Zone filter
      if (selectedZone !== "All Kenya" && data.zone !== selectedZone) {
        return false;
      }
      // Search filter
      if (!q) return true;
      const matchName = name.toLowerCase().includes(q);
      const matchSub = data.subcounties.some((s) => s.toLowerCase().includes(q));
      return matchName || matchSub;
    });
  }, [searchQuery, selectedZone]);

  // Apply location change to Auth state, local cache, and backend database
  const applyLocation = async (loc: DetectedLocation) => {
    saveCachedLocation(loc);

    // Update in-memory user AuthContext
    updateUser({
      county: loc.county,
      subcounty: loc.subcounty,
      latitude: loc.latitude,
      longitude: loc.longitude,
    });

    // Notify parent component
    if (onLocationSelected) {
      onLocationSelected(loc);
    }

    // Persist to Neon Postgres backend if logged in
    if (token) {
      try {
        await Promise.allSettled([
          api.users.updateMe(
            {
              county: loc.county,
              subcounty: loc.subcounty,
              latitude: loc.latitude,
              longitude: loc.longitude,
            },
            token
          ),
          api.farms.updateMe(
            {
              latitude: loc.latitude,
              longitude: loc.longitude,
            },
            token
          ),
        ]);
      } catch (err) {
        console.warn("Could not sync location update to server:", err);
      }
    }

    setStatusMessage({
      text: `✓ Location updated to ${loc.subcounty ? `${loc.subcounty}, ` : ""}${loc.county} County`,
      type: "success",
    });

    setTimeout(() => {
      setStatusMessage(null);
      onClose();
    }, 900);
  };

  // High-accuracy live GPS satellite refresh
  const handleDetectGPS = async () => {
    if (detecting) return;
    setDetecting(true);
    setStatusMessage({
      text: "Acquiring live satellite GPS coordinates in your area...",
      type: "info",
    });

    try {
      // Force fresh GPS satellite reading (maximumAge: 0)
      const loc = await detectRealLocation({ forceFresh: true, timeoutMs: 16000 });
      await applyLocation(loc);
    } catch (err: any) {
      setStatusMessage({
        text: "Could not get GPS fix. Please select your county from the list below.",
        type: "error",
      });
      setTimeout(() => setStatusMessage(null), 4000);
    } finally {
      setDetecting(false);
    }
  };

  // Manual county/subcounty selection
  const handleSelectCounty = async (countyName: string, subcountyName?: string) => {
    const data = KENYA_COUNTY_COORDINATES[countyName];
    if (!data) return;

    const chosenSubcounty = subcountyName || data.subcounties[0] || countyName;
    const loc: DetectedLocation = {
      county: countyName,
      subcounty: chosenSubcounty,
      latitude: data.lat,
      longitude: data.lng,
      method: "manual",
      accuracyDesc: `Manual selection (${chosenSubcounty}, ${countyName})`,
      timestamp: Date.now(),
    };

    await applyLocation(loc);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] sm:max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-400 flex items-center justify-center text-lg font-bold border border-emerald-200/60 dark:border-emerald-800">
              📍
            </div>
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white font-display">
                Change Farm Location
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Weather, crop advisory & prices adapt to your location
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 flex items-center justify-center font-bold text-sm transition-colors"
            aria-label="Close location modal"
          >
            ✕
          </button>
        </div>

        {/* Current Active Location Banner */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs shrink-0">
          <span className="text-slate-500 dark:text-slate-400 font-medium">Currently active:</span>
          <span className="font-bold text-emerald-800 dark:text-emerald-300 bg-white dark:bg-slate-800 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-700/60 shadow-2xs">
            {currentSubcounty ? `${currentSubcounty}, ` : ""}{currentCounty} County
          </span>
        </div>

        {/* Status notification toast */}
        {statusMessage && (
          <div
            className={`px-4 py-2.5 text-xs font-semibold flex items-center gap-2 shrink-0 ${
              statusMessage.type === "success"
                ? "bg-emerald-500 text-white"
                : statusMessage.type === "error"
                ? "bg-red-500 text-white"
                : "bg-[#14532d] text-white"
            }`}
          >
            {statusMessage.type === "info" && (
              <svg className="animate-spin w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}

        {/* Main Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 no-scrollbar">
          {/* 1-Tap Live GPS Refresh Button */}
          <button
            type="button"
            onClick={handleDetectGPS}
            disabled={detecting}
            className="w-full relative overflow-hidden group p-3.5 rounded-2xl bg-gradient-to-r from-[#052e16] via-[#14532d] to-emerald-700 text-white shadow-md shadow-emerald-950/20 active:scale-[0.98] transition-all flex items-center justify-between border border-emerald-500/30"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                {detecting ? (
                  <svg className="animate-spin w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  "📡"
                )}
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black tracking-wider uppercase text-emerald-300 font-mono">
                  SATELLITE PINPOINT
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                  {detecting ? "Scanning Satellites..." : "Auto-Detect Fresh GPS Location"}
                </p>
                <p className="text-[10px] text-emerald-100/80">
                  Ideal when visiting rural farm or home in shags
                </p>
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-white/20 text-[11px] font-bold text-white group-hover:bg-white/30 transition-colors">
              Refresh ↻
            </div>
          </button>

          {/* Search Box */}
          <div className="relative">
            <svg
              className="absolute left-3.5 top-3 w-4 h-4 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search county or town (e.g. Kisii, Kangema, Njoro, Kitale)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-2xl bg-slate-100/80 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                ✕
              </button>
            )}
          </div>

          {/* Zone Chips Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {KENYA_ZONES.map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all ${
                  selectedZone === zone
                    ? "bg-[#14532d] text-white shadow-2xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {zone}
              </button>
            ))}
          </div>

          {/* County / Sub-county List */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 uppercase font-bold tracking-wider px-1">
              <span>Counties ({filteredCounties.length})</span>
              <span>Tap to choose sub-county</span>
            </div>

            <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1 no-scrollbar">
              {filteredCounties.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-400">
                  No counties or subcounties matching &quot;{searchQuery}&quot;
                </div>
              ) : (
                filteredCounties.map(([name, data]) => {
                  const isCurrent = currentCounty.toLowerCase() === name.toLowerCase();
                  const isExpanded = expandedCounty === name;

                  return (
                    <div
                      key={name}
                      className={`rounded-2xl border transition-all ${
                        isCurrent
                          ? "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                          : "bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      {/* County Row */}
                      <div className="p-3 flex items-center justify-between gap-2">
                        <div
                          className="flex-1 cursor-pointer min-w-0"
                          onClick={() => setExpandedCounty(isExpanded ? null : name)}
                        >
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                              {name} County
                            </h4>
                            {isCurrent && (
                              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/60 px-1.5 py-0.2 rounded">
                                Active
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-slate-400 truncate mt-0.5">
                            {data.zone} · {data.subcounties.slice(0, 3).join(", ")}
                            {data.subcounties.length > 3 ? "..." : ""}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {/* 1-click select entire county */}
                          <button
                            type="button"
                            onClick={() => handleSelectCounty(name)}
                            className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800 hover:bg-[#14532d] hover:text-white text-slate-700 dark:text-slate-200 transition-colors"
                            title={`Select ${name} County`}
                          >
                            Select
                          </button>

                          {/* Expand subcounties */}
                          <button
                            type="button"
                            onClick={() => setExpandedCounty(isExpanded ? null : name)}
                            className="w-7 h-7 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                          >
                            <span className="text-xs">{isExpanded ? "▲" : "▼"}</span>
                          </button>
                        </div>
                      </div>

                      {/* Expanded Sub-counties Pill Grid */}
                      {isExpanded && (
                        <div className="p-3 pt-0 border-t border-slate-100 dark:border-slate-800/80 mt-1">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                            Choose Sub-County in {name}:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {data.subcounties.map((sub) => {
                              const isSubActive =
                                isCurrent && currentSubcounty.toLowerCase() === sub.toLowerCase();

                              return (
                                <button
                                  key={sub}
                                  type="button"
                                  onClick={() => handleSelectCounty(name, sub)}
                                  className={`px-2.5 py-1 rounded-xl text-[11px] font-medium transition-all ${
                                    isSubActive
                                      ? "bg-[#14532d] text-white shadow-2xs font-bold"
                                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-700"
                                  }`}
                                >
                                  {sub}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 sm:p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-center shrink-0">
          <p className="text-[11px] text-slate-400">
            AgriGenius automatically syncs your county with Kenya Met Department &amp; KALRO soil models.
          </p>
        </div>
      </div>
    </div>
  );
}
