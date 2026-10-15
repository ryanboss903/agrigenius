"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { api } from "@/lib/api/client";
import { KENYA_COUNTIES } from "@/lib/data/crops";

interface ProduceListing {
  id: string;
  cropType: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  grade: string;
  county: string;
  farmerName: string;
  farmerVerified: boolean;
  image: string;
  availableUntil: string;
  type: "sell" | "demand";
  createdAt?: string;
}

interface MarketPrice {
  crop: string;
  market: string;
  price: number;
  unit: string;
  change: string;
  trend: "up" | "down" | "stable";
}

const CATEGORIES = [
  { id: "all", label: "All Produce", icon: "🌱" },
  { id: "cereals", label: "Cereals & Grains", icon: "🌽", keywords: ["maize", "corn", "wheat", "rice", "sorghum", "millet", "barley"] },
  { id: "horticulture", label: "Vegetables", icon: "🍅", keywords: ["tomato", "onion", "cabbage", "kales", "spinach", "capsicum", "pepper", "carrot", "potato"] },
  { id: "fruits", label: "Fruits", icon: "🥑", keywords: ["banana", "avocado", "mango", "watermelon", "orange", "passion"] },
  { id: "cash", label: "Cash Crops", icon: "☕", keywords: ["coffee", "tea", "sugarcane", "cotton", "macadamia"] },
  { id: "legumes", label: "Legumes", icon: "🫘", keywords: ["bean", "beans", "pea", "peas", "lentil", "cowpea", "groundnut"] },
];

const DEFAULT_MARKET_PRICES: MarketPrice[] = [
  { crop: "Dry Maize", market: "Wakulima (Nairobi)", price: 3850, unit: "90kg bag", change: "+4.2%", trend: "up" },
  { crop: "Red Irish Potatoes", market: "Wakulima (Nairobi)", price: 4200, unit: "50kg bag", change: "+2.1%", trend: "up" },
  { crop: "Tomatoes (Cal-J)", market: "Kongowea (Mombasa)", price: 4500, unit: "crate", change: "-3.5%", trend: "down" },
  { crop: "Red Creole Onions", market: "Eldoret Main", price: 5200, unit: "90kg bag", change: "+1.8%", trend: "up" },
  { crop: "Rosecoco Beans", market: "Nakuru Wholesalers", price: 7800, unit: "90kg bag", change: "0.0%", trend: "stable" },
  { crop: "Hass Avocados", market: "Export Depot Nairobi", price: 95, unit: "kg", change: "+8.0%", trend: "up" },
];

const BASELINE_LISTINGS: ProduceListing[] = [
  {
    id: "lst-1",
    cropType: "Maize",
    variety: "H614D Highland White",
    quantity: 120,
    unit: "90kg bag",
    pricePerUnit: 3800,
    grade: "Grade 1 (Moisture <13.5%)",
    county: "Trans Nzoia",
    farmerName: "Samuel Kipchoge",
    farmerVerified: true,
    image: "/assets/barn_maize.png",
    availableUntil: "2026-11-15",
    type: "sell",
  },
  {
    id: "lst-2",
    cropType: "Tomatoes",
    variety: "Cal-J Premium Red",
    quantity: 65,
    unit: "crate",
    pricePerUnit: 4200,
    grade: "Grade 1 Firm",
    county: "Kirinyaga",
    farmerName: "Grace Wanjiku",
    farmerVerified: true,
    image: "/assets/crop_tomatoes.png",
    availableUntil: "2026-10-30",
    type: "sell",
  },
  {
    id: "lst-3",
    cropType: "Onions",
    variety: "Red Creole Cured",
    quantity: 80,
    unit: "90kg bag",
    pricePerUnit: 5200,
    grade: "Grade 1 Cured",
    county: "Kajiado",
    farmerName: "Daniel Ole Metito",
    farmerVerified: true,
    image: "/assets/red_onions.png",
    availableUntil: "2026-11-05",
    type: "sell",
  },
  {
    id: "dem-1",
    cropType: "White Maize",
    variety: "Commercial Milling Grade",
    quantity: 500,
    unit: "90kg bag",
    pricePerUnit: 3900,
    grade: "Grade 1 or 2",
    county: "Nairobi",
    farmerName: "Unga Millers Ltd",
    farmerVerified: true,
    image: "/assets/grain_closeup.png",
    availableUntil: "2026-11-30",
    type: "demand",
  },
];

export default function MarketplacePage() {
  const [listings, setListings] = useState<ProduceListing[]>(BASELINE_LISTINGS);
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>(DEFAULT_MARKET_PRICES);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "sell" | "demand">("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price_asc" | "price_desc">("newest");

  /* ── Load real listings & market prices ────────────────────── */
  useEffect(() => {
    let alive = true;

    async function loadData() {
      setLoading(true);
      try {
        const [listingsRes, pricesRes] = await Promise.allSettled([
          api.listings.getAll(),
          api.marketPrices.getTicker(),
        ]);

        if (alive && pricesRes.status === "fulfilled" && pricesRes.value?.ticker) {
          const mappedPrices = pricesRes.value.ticker.map((t: any) => ({
            crop: t.crop,
            market: t.market || "Regional Hub",
            price: Number(t.price),
            unit: t.unit,
            change: t.change || "0.0%",
            trend: t.trend || "stable",
          }));
          if (mappedPrices.length > 0) setMarketPrices(mappedPrices);
        }

        if (alive && listingsRes.status === "fulfilled" && listingsRes.value?.listings) {
          const remoteMapped: ProduceListing[] = listingsRes.value.listings.map((l: any) => ({
            id: l.id,
            cropType: l.crop_type || l.cropType,
            variety: l.variety || "",
            quantity: Number(l.quantity) || 0,
            unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
            pricePerUnit: Number(l.asking_price_per_unit) || Number(l.pricePerUnit) || 0,
            grade: l.grade || "Grade 1",
            county: l.county || "Kenya",
            farmerName: l.farmer_name || l.farmerName || "Local Farmer",
            farmerVerified: Boolean(l.farmer_verified ?? l.farmerVerified ?? true),
            image: l.image_url || l.image || "/assets/barn_maize.png",
            availableUntil: l.available_until || l.availableUntil || "2026-12-31",
            type: (l.type === "demand" ? "demand" : "sell") as "sell" | "demand",
            createdAt: l.created_at,
          }));

          // Merge local listings created by the user in this browser
          let localMapped: ProduceListing[] = [];
          try {
            const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
            localMapped = local.map((l: any) => ({
              id: l.id,
              cropType: l.crop_type || l.cropType,
              variety: l.variety || "",
              quantity: Number(l.quantity) || 0,
              unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
              pricePerUnit: Number(l.asking_price_per_unit) || Number(l.pricePerUnit) || 0,
              grade: l.grade || "Grade 1",
              county: l.county || "Kenya",
              farmerName: l.farmer_name || "My Farm Produce",
              farmerVerified: true,
              image: l.image_url || "/assets/barn_maize.png",
              availableUntil: l.available_until || "2026-12-31",
              type: (l.type === "demand" ? "demand" : "sell") as "sell" | "demand",
              createdAt: l.created_at,
            }));
          } catch (e) {}

          const combined = [...localMapped, ...remoteMapped];
          const seen = new Set();
          const unique = combined.filter((item) => {
            if (seen.has(item.id)) return false;
            seen.add(item.id);
            return true;
          });

          if (unique.length > 0) {
            setListings(unique);
          }
        }
      } catch (err) {
        console.warn("Marketplace fetch error:", err);
      } finally {
        if (alive) setLoading(false);
      }
    }

    loadData();
    return () => {
      alive = false;
    };
  }, []);

  /* ── Filter & Sort ─────────────────────────────────────────── */
  const filteredListings = listings
    .filter((item) => {
      if (activeTab === "sell" && item.type !== "sell") return false;
      if (activeTab === "demand" && item.type !== "demand") return false;
      if (selectedCounty && item.county !== selectedCounty) return false;

      // Category filter
      if (selectedCategory !== "all") {
        const cat = CATEGORIES.find((c) => c.id === selectedCategory);
        if (cat && cat.keywords) {
          const match = cat.keywords.some(
            (kw) =>
              item.cropType.toLowerCase().includes(kw) ||
              item.variety.toLowerCase().includes(kw)
          );
          if (!match) return false;
        }
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          item.cropType.toLowerCase().includes(q) ||
          item.variety.toLowerCase().includes(q) ||
          item.county.toLowerCase().includes(q) ||
          item.farmerName.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price_asc") return a.pricePerUnit - b.pricePerUnit;
      if (sortBy === "price_desc") return b.pricePerUnit - a.pricePerUnit;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32">
      {/* ────────────────────────── TOP HEADER ────────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#fafaf8]/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Produce Exchange
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct farm-gate trade with verified Kenyan producers
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/marketplace/my-listings"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 active:scale-95 transition-all shadow-2xs"
            >
              <span>My Listings</span>
            </Link>
            <Link
              href="/marketplace/create"
              className="inline-flex items-center gap-1.5 bg-forest-800 hover:bg-forest-900 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-sm active:scale-95 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Sell Produce</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 space-y-5">
        {/* ────────────── INTERACTIVE WHOLESALE BENCHMARK TICKER ────────────── */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-forest-800 uppercase tracking-wider bg-forest-50 px-2.5 py-1 rounded-full">
                Kenya Wholesale Benchmarks
              </span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">
                Real market index
              </span>
            </div>
            <span className="text-[11px] font-mono font-medium text-slate-500">
              Live updates
            </span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
            {marketPrices.map((item, idx) => {
              const up = item.trend === "up";
              const down = item.trend === "down";
              return (
                <div
                  key={idx}
                  className="min-w-[190px] p-3 rounded-2xl bg-[#fafaf8] border border-slate-200/70 shrink-0 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-900 truncate max-w-[110px]">
                      {item.crop}
                    </span>
                    <span
                      className={`text-[10px] font-bold font-mono px-1.5 py-0.5 rounded-md ${
                        up
                          ? "bg-emerald-50 text-emerald-700"
                          : down
                          ? "bg-red-50 text-red-600"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {item.change}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-slate-900">
                    KES {item.price.toLocaleString()}
                    <span className="text-[10px] text-slate-400 font-normal ml-0.5">
                      /{item.unit}
                    </span>
                  </p>
                  <p className="text-[10px] text-slate-400 truncate mt-1">
                    📍 {item.market}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ────────────────────── SEARCH & FILTERS ────────────────────── */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search crop, variety, or farmer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 focus:border-transparent transition-all placeholder:text-slate-400 font-medium"
              />
            </div>

            {/* County Select */}
            <div className="w-full sm:w-52">
              <select
                value={selectedCounty}
                onChange={(e) => setSelectedCounty(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 transition-all text-slate-700 font-medium"
              >
                <option value="">All 47 Counties</option>
                {KENYA_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="w-full sm:w-44">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800 transition-all text-slate-700 font-medium"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Segmented Type Toggle & Category Chips */}
          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-1.5 p-1 bg-[#fafaf8] rounded-xl border border-slate-200/80">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "all"
                      ? "bg-forest-800 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  All ({listings.length})
                </button>
                <button
                  onClick={() => setActiveTab("sell")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "sell"
                      ? "bg-forest-800 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  🌾 For Sale ({listings.filter((x) => x.type === "sell").length})
                </button>
                <button
                  onClick={() => setActiveTab("demand")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "demand"
                      ? "bg-forest-800 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  🏢 Buyer Demands ({listings.filter((x) => x.type === "demand").length})
                </button>
              </div>

              <Link
                href="/marketplace/my-listings"
                className="sm:hidden text-xs font-bold text-forest-800 hover:underline"
              >
                My Listings →
              </Link>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 flex items-center gap-1.5 transition-all active:scale-95 ${
                      isSelected
                        ? "bg-forest-800 text-white shadow-xs"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ────────────────────────── LISTINGS GRID ────────────────────────── */}
        <section>
          {loading && (
            <div className="py-12 text-center">
              <div className="w-8 h-8 border-3 border-forest-800 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-xs text-slate-400 font-medium">Refreshing produce listings...</p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredListings.map((item) => (
              <Link
                key={item.id}
                href={`/marketplace/${item.id}`}
                className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-2xs hover:shadow-md active:scale-[0.99] transition-all flex flex-col"
              >
                {/* Image Hero with Gradient & Error Fallback */}
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.cropType}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Decorative fallback background if image hidden */}
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-forest-900 to-slate-900 -z-1 flex items-center justify-center text-white text-3xl font-extrabold select-none">
                    {item.cropType.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  {/* Status Tag top-left */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full text-white shadow-xs ${
                        item.type === "demand" ? "bg-amber-500" : "bg-forest-800"
                      }`}
                    >
                      {item.type === "demand" ? "Buyer Demand" : "Harvest Ready"}
                    </span>
                  </div>

                  {/* Grade top-right */}
                  <div className="absolute top-3 right-3">
                    <span className="text-[11px] font-bold bg-white/90 backdrop-blur-md text-slate-800 px-2.5 py-0.5 rounded-full shadow-2xs">
                      {item.grade}
                    </span>
                  </div>

                  {/* Bottom title & price overlay */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                    <div className="min-w-0 pr-2">
                      <h2 className="font-extrabold text-base sm:text-lg leading-tight drop-shadow-sm truncate">
                        {item.cropType}
                      </h2>
                      <p className="text-[11px] text-slate-200 truncate">{item.variety || "Standard Grade"}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-slate-300 block font-medium">KES</span>
                      <p className="text-base sm:text-lg font-black leading-none">
                        {item.pricePerUnit.toLocaleString()}
                      </p>
                      <span className="text-[10px] text-slate-300 font-medium">/{item.unit}</span>
                    </div>
                  </div>
                </div>

                {/* Card Details Body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span className="flex items-center gap-1 font-medium text-slate-700">
                        <svg className="w-3.5 h-3.5 text-forest-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {item.county}
                      </span>
                      <span className="font-bold text-slate-900 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                        {item.quantity} {item.unit}s
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-forest-50 text-forest-800 flex items-center justify-center text-[10px] font-extrabold shrink-0">
                          {item.farmerName.charAt(0)}
                        </div>
                        <span className="text-slate-800 font-bold truncate max-w-[130px]">
                          {item.farmerName}
                        </span>
                        {item.farmerVerified && (
                          <svg className="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>

                      <span className="text-[11px] text-slate-400 font-medium">
                        Valid: {new Date(item.availableUntil).toLocaleDateString("en-KE", { month: "short", day: "numeric" })}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-forest-800 font-bold group-hover:text-forest-900">
                    <span>View Details & Order</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredListings.length === 0 && !loading && (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 mt-4 p-6">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3 text-xl">
                🔍
              </div>
              <h3 className="text-base font-bold text-slate-900">No produce matches your filters</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try selecting a different county or category, or create a new produce listing.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedCounty("");
                  setSearchQuery("");
                  setActiveTab("all");
                }}
                className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
