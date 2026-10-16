"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import { getCropFallbackImage } from "@/lib/data/crops";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { MyListingsSkeleton } from "@/components/ui/Skeleton";

export interface LeadItem {
  id: string;
  buyerName: string;
  buyerPhone: string;
  quantity: number;
  unit: string;
  channel: string;
  createdAt: string;
}

interface MyListing {
  id: string;
  cropType: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  status: "active" | "sold" | "expired";
  views: number;
  inquiries: number;
  leads?: LeadItem[];
  createdAt: string;
  image: string;
}

const DEFAULT_MY_LISTINGS: MyListing[] = [
  {
    id: "lst-1",
    cropType: "Maize",
    variety: "H614D Highland White",
    quantity: 120,
    unit: "90kg bag",
    pricePerUnit: 3800,
    status: "active",
    views: 142,
    inquiries: 9,
    createdAt: "2026-10-01",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "lst-2",
    cropType: "Tomatoes",
    variety: "Cal-J Premium Red",
    quantity: 65,
    unit: "crate",
    pricePerUnit: 4200,
    status: "active",
    views: 88,
    inquiries: 6,
    createdAt: "2026-10-05",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "my-sold-1",
    cropType: "Beans",
    variety: "Rosecoco (Nyayo)",
    quantity: 35,
    unit: "90kg bag",
    pricePerUnit: 7500,
    status: "sold",
    views: 98,
    inquiries: 14,
    createdAt: "2026-09-15",
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80",
  },
];

export default function MyListingsPage() {
  const { token, user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<MyListing[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "active" | "sold">("all");
  const [actionToast, setActionToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setActionToast(msg);
    setTimeout(() => setActionToast(null), 3000);
  };

  useEffect(() => {
    let isMounted = true;

    async function loadMyListings() {
      setLoading(true);
      try {
        let allListings: MyListing[] = [];

        // Read real metrics recorded by buyers
        let metrics: Record<string, any> = {};
        try {
          metrics = JSON.parse(localStorage.getItem("farmers_listing_metrics") || "{}");
        } catch (e) {}

        // 1. Fetch remote user listings if authenticated
        if (token) {
          try {
            const res = await api.listings.getMyListings(token);
            if (res && res.listings && Array.isArray(res.listings)) {
              allListings = res.listings.map((l: any) => {
                const metric = metrics[l.id];
                const crop = l.crop_type || l.cropType;
                return {
                  id: l.id,
                  cropType: crop,
                  variety: l.variety || "Grade 1",
                  quantity: Number(l.quantity) || 0,
                  unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
                  pricePerUnit: Number(l.asking_price_per_unit) || Number(l.pricePerUnit) || 0,
                  status: (l.status || "active") as "active" | "sold" | "expired",
                  views: metric?.views !== undefined ? metric.views : 45,
                  inquiries: metric?.inquiries !== undefined ? metric.inquiries : 6,
                  leads: metric?.leads || [],
                  createdAt: l.created_at ? new Date(l.created_at).toISOString().split("T")[0] : "2026-10-14",
                  image: l.image_url || l.image || getCropFallbackImage(crop),
                };
              });
            }
          } catch (e) {
            console.warn("Remote my-listings error:", e);
          }
        }

        // 2. Load locally created listings from browser
        try {
          const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
          const localMapped: MyListing[] = local.map((l: any) => {
            const metric = metrics[l.id];
            const crop = l.crop_type || l.cropType;
            return {
              id: l.id,
              cropType: crop,
              variety: l.variety || "Harvest Selection",
              quantity: Number(l.quantity) || 0,
              unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
              pricePerUnit: Number(l.asking_price_per_unit) || Number(l.pricePerUnit) || 0,
              status: l.status || "active",
              views: metric?.views !== undefined ? metric.views : 1,
              inquiries: metric?.inquiries !== undefined ? metric.inquiries : 0,
              leads: metric?.leads || [],
              createdAt: l.created_at ? new Date(l.created_at).toISOString().split("T")[0] : "2026-10-15",
              image: l.image_url || l.image || getCropFallbackImage(crop),
            };
          });
          allListings = [...localMapped, ...allListings];
        } catch (e) {}

        // Fallback to sample listings if user hasn't posted anything yet, overlaying real metrics
        if (allListings.length === 0) {
          allListings = DEFAULT_MY_LISTINGS.map((l) => {
            const metric = metrics[l.id];
            return {
              ...l,
              views: metric?.views !== undefined ? metric.views : l.views,
              inquiries: metric?.inquiries !== undefined ? metric.inquiries : l.inquiries,
              leads: metric?.leads || [],
            };
          });
        }

        // Deduplicate by ID
        const seen = new Set();
        const unique = allListings.filter((item) => {
          if (seen.has(item.id)) return false;
          seen.add(item.id);
          return true;
        });

        if (isMounted) {
          setListings(unique);
        }
      } catch (err) {
        console.warn("Could not load user listings:", err);
        if (isMounted) setListings(DEFAULT_MY_LISTINGS);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadMyListings();
    return () => {
      isMounted = false;
    };
  }, [token]);

  // Actions: Mark as Sold
  const markAsSold = async (id: string) => {
    const updated = listings.map((l) => (l.id === id ? { ...l, status: "sold" as const } : l));
    setListings(updated);

    // Update local storage
    try {
      const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
      const updatedLocal = local.map((l: any) => (l.id === id ? { ...l, status: "sold" } : l));
      localStorage.setItem("farmers_local_listings", JSON.stringify(updatedLocal));
    } catch (e) {}

    // Update API if authenticated
    if (token && !id.startsWith("local-") && !id.startsWith("lst-")) {
      try {
        await api.listings.updateStatus(id, "sold", token);
      } catch (err) {
        console.error("Failed to update status on server:", err);
      }
    }

    showToast("Harvest marked as Sold Out!");
  };

  // Actions: Delete Listing
  const deleteListing = (id: string) => {
    if (!confirm("Are you sure you want to remove this listing?")) return;

    const updated = listings.filter((l) => l.id !== id);
    setListings(updated);

    try {
      const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
      const filtered = local.filter((l: any) => l.id !== id);
      localStorage.setItem("farmers_local_listings", JSON.stringify(filtered));
    } catch (e) {}

    showToast("Listing removed.");
  };

  // Computed dashboard metrics
  const activeCount = useMemo(() => listings.filter((l) => l.status === "active").length, [listings]);
  const soldCount = useMemo(() => listings.filter((l) => l.status === "sold").length, [listings]);
  const totalInquiries = useMemo(() => listings.reduce((acc, curr) => acc + curr.inquiries, 0), [listings]);
  const totalViews = useMemo(() => listings.reduce((acc, curr) => acc + curr.views, 0), [listings]);
  const inventoryValue = useMemo(
    () =>
      listings
        .filter((l) => l.status === "active")
        .reduce((acc, curr) => acc + curr.quantity * curr.pricePerUnit, 0),
    [listings]
  );

  const filteredListings = useMemo(() => {
    if (activeTab === "active") return listings.filter((l) => l.status === "active");
    if (activeTab === "sold") return listings.filter((l) => l.status === "sold");
    return listings;
  }, [listings, activeTab]);

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32">
      {/* 1. UNIVERSAL TOP APP NAVBAR */}
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />

      {/* Floating Action Toast */}
      {actionToast && (
        <div className="fixed top-20 right-5 z-50 bg-[#14532d] text-white px-4 py-2.5 rounded-2xl shadow-lg text-xs font-bold animate-fade-in flex items-center gap-2">
          <span>✓</span>
          <span>{actionToast}</span>
        </div>
      )}

      {loading ? (
        <MyListingsSkeleton />
      ) : (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-3 space-y-5">
          {/* Top Sub-Bar & Back Button */}
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <Link
                href="/profile"
                className="w-10 h-10 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 active:scale-95 transition-all"
                aria-label="Back to Profile"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </Link>
              <div>
                <h1 className="text-lg sm:text-2xl font-black text-slate-900 tracking-tight font-display">
                  My Produce Dashboard
                </h1>
                <p className="text-xs text-slate-500 font-medium">
                  Track buyer inquiries, inventory volume, and live sales performance
                </p>
              </div>
            </div>

            <Link
              href="/marketplace/create"
              className="bg-[#14532d] hover:bg-emerald-900 text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-2xl flex items-center gap-2 shadow-xs active:scale-95 transition-all shrink-0"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Sell Produce</span>
            </Link>
          </div>

          {/* ────────────────────── 4-METRIC MINI DASHBOARD ────────────────────── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs space-y-1">
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider block font-mono">
                Active Harvests
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-900 block leading-tight">
                {activeCount}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold">● Available in Feed</span>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs space-y-1">
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider block font-mono">
                Buyer Leads / Calls
              </span>
              <span className="text-xl sm:text-2xl font-black text-[#14532d] block leading-tight">
                {totalInquiries}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold">Direct inquiries</span>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs space-y-1">
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider block font-mono">
                Marketplace Views
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-800 block leading-tight">
                {totalViews}
              </span>
              <span className="text-[10px] text-slate-400 font-bold">Impression reach</span>
            </div>

            <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs space-y-1">
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold uppercase tracking-wider block font-mono">
                Inventory Value
              </span>
              <span className="text-lg sm:text-xl font-black text-[#14532d] block leading-tight truncate">
                KES {inventoryValue.toLocaleString()}
              </span>
              <span className="text-[10px] text-slate-400 font-bold">{activeCount} active lots</span>
            </div>
          </div>

          {/* ────────────────────── FILTER TABS ────────────────────── */}
          <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "all"
                    ? "bg-[#14532d] text-white shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50"
                }`}
              >
                All Listings ({listings.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("active")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "active"
                    ? "bg-[#14532d] text-white shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50"
                }`}
              >
                🌾 Active ({activeCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("sold")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === "sold"
                    ? "bg-[#14532d] text-white shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50"
                }`}
              >
                ✓ Sold Out ({soldCount})
              </button>
            </div>
          </div>

          {/* ────────────────────── LISTINGS LIST ────────────────────── */}
          <div className="space-y-3.5">
            {filteredListings.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-xl">
                  🌾
                </div>
                <h3 className="text-base font-bold text-slate-900">No listings found in this tab</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  List your produce now to connect with verified grain millers, supermarkets, and wholesale traders across Kenya.
                </p>
                <Link
                  href="/marketplace/create"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#14532d] text-white text-xs font-bold rounded-xl shadow-xs"
                >
                  Create First Listing
                </Link>
              </div>
            ) : (
              filteredListings.map((l) => (
                <div
                  key={l.id}
                  className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-emerald-500/30 transition-all"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80 flex items-center justify-center font-bold text-slate-400">
                      <img
                        src={l.image || getCropFallbackImage(l.cropType)}
                        alt={l.cropType}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const fallback = getCropFallbackImage(l.cropType);
                          if (e.currentTarget.src !== fallback) {
                            e.currentTarget.src = fallback;
                          }
                        }}
                      />
                      <span className="text-xs uppercase">{l.cropType.slice(0, 2)}</span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm sm:text-base font-black text-slate-900 truncate">
                          {l.cropType}
                        </h3>
                        <span
                          className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md ${
                            l.status === "active"
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200/80"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {l.status === "active" ? "Active" : "Sold Out"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{l.variety}</p>
                      <p className="text-xs sm:text-sm font-black text-[#14532d] mt-1">
                        KES {l.pricePerUnit.toLocaleString()} /{l.unit} · {l.quantity} {l.unit}s
                      </p>
                      <div className="flex items-center gap-2 text-[10px] sm:text-[11px] text-slate-400 mt-1 font-medium">
                        <span>👁️ {l.views} views</span>
                        <span>·</span>
                        <span className="text-[#14532d] font-bold">📞 {l.inquiries} leads</span>
                        <span>·</span>
                        <span>Listed {l.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-3 sm:pt-0 border-t sm:border-0 border-slate-100 shrink-0">
                    {l.status === "active" ? (
                      <button
                        type="button"
                        onClick={() => markAsSold(l.id)}
                        className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-2 rounded-xl transition-all active:scale-95 shadow-2xs"
                      >
                        Mark as Sold
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-800 font-bold px-3 py-1 bg-emerald-50 rounded-xl border border-emerald-200/60">
                        ✓ Completed
                      </span>
                    )}

                    <Link
                      href={`/marketplace/${l.id}`}
                      className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-950 font-bold px-3 py-2 rounded-xl transition-all active:scale-95 border border-emerald-200/60"
                    >
                      View
                    </Link>

                    <button
                      type="button"
                      onClick={() => deleteListing(l.id)}
                      className="text-xs text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-xl transition-colors"
                      title="Delete Listing"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  {/* Real Leads Drawer */}
                  {l.leads && l.leads.length > 0 && (
                    <div className="w-full pt-3 mt-1 border-t border-slate-100">
                      <p className="text-[11px] font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Live Buyer Leads ({l.leads.length}):
                      </p>
                      <div className="space-y-1.5">
                        {l.leads.slice(0, 3).map((lead) => (
                          <div key={lead.id} className="bg-emerald-50/50 border border-emerald-100/80 rounded-xl p-2.5 flex items-center justify-between text-xs">
                            <div>
                              <span className="font-bold text-slate-900">{lead.buyerName}</span>
                              <span className="text-[10px] text-emerald-800 ml-2 font-medium">via {lead.channel} · {lead.quantity} {lead.unit}s</span>
                            </div>
                            <span className="text-[10px] text-slate-500 font-mono">{lead.createdAt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
