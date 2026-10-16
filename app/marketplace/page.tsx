"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { api } from "@/lib/api/client";
import { KENYA_COUNTIES, getCropFallbackImage } from "@/lib/data/crops";
import { MarketplaceSkeleton } from "@/components/ui/Skeleton";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";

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
  history: number[];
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
  { crop: "Dry Maize", market: "Wakulima (NBI)", price: 3850, unit: "90kg bag", change: "+4.2%", trend: "up", history: [3620, 3680, 3720, 3740, 3790, 3810, 3850] },
  { crop: "Red Potatoes", market: "Wakulima (NBI)", price: 4200, unit: "50kg bag", change: "+2.1%", trend: "up", history: [3980, 4020, 4080, 4120, 4160, 4180, 4200] },
  { crop: "Cal-J Tomatoes", market: "Kongowea (MSA)", price: 4500, unit: "crate", change: "-3.5%", trend: "down", history: [4780, 4720, 4680, 4640, 4600, 4560, 4500] },
  { crop: "Red Creole Onions", market: "Eldoret Main", price: 5200, unit: "90kg bag", change: "+1.8%", trend: "up", history: [4980, 5020, 5060, 5100, 5130, 5170, 5200] },
  { crop: "Rosecoco Beans", market: "Nakuru Hub", price: 7800, unit: "90kg bag", change: "0.0%", trend: "stable", history: [7800, 7800, 7800, 7800, 7800, 7800, 7800] },
  { crop: "Hass Avocados", market: "Depot (NBI)", price: 95, unit: "kg", change: "+8.0%", trend: "up", history: [82, 84, 86, 88, 90, 92, 95] },
  { crop: "Arabica Coffee", market: "NBI Auction", price: 14800, unit: "50kg parchment", change: "+3.4%", trend: "up", history: [14100, 14250, 14400, 14500, 14650, 14720, 14800] },
];

const BASELINE_LISTINGS: ProduceListing[] = [
  {
    id: "lst-1",
    cropType: "Maize",
    variety: "H614D Highland White",
    quantity: 120,
    unit: "90kg bag",
    pricePerUnit: 3800,
    grade: "Grade 1",
    county: "Trans Nzoia",
    farmerName: "Samuel Kipchoge",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80",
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
    grade: "Grade 1",
    county: "Kirinyaga",
    farmerName: "Grace Wanjiku",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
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
    grade: "Grade 1",
    county: "Kajiado",
    farmerName: "Daniel Ole Metito",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80",
    availableUntil: "2026-11-05",
    type: "sell",
  },
  {
    id: "lst-4",
    cropType: "Hass Avocados",
    variety: "Export Quality Large",
    quantity: 1500,
    unit: "kg",
    pricePerUnit: 90,
    grade: "Export A",
    county: "Murang'a",
    farmerName: "James Mwangi",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80",
    availableUntil: "2026-11-20",
    type: "sell",
  },
  {
    id: "lst-5",
    cropType: "Rosecoco Beans",
    variety: "Dry Cleaned Grade 1",
    quantity: 45,
    unit: "90kg bag",
    pricePerUnit: 7800,
    grade: "Grade 1",
    county: "Machakos",
    farmerName: "Agnes Mutua",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80",
    availableUntil: "2026-11-12",
    type: "sell",
  },
  {
    id: "lst-6",
    cropType: "Irish Potatoes",
    variety: "Shangi Harvest Fresh",
    quantity: 90,
    unit: "50kg bag",
    pricePerUnit: 3900,
    grade: "Grade 1",
    county: "Nyandarua",
    farmerName: "Peter Kariuki",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
    availableUntil: "2026-11-18",
    type: "sell",
  },
  {
    id: "lst-7",
    cropType: "Cabbage",
    variety: "Gloria F1 Heavy Head",
    quantity: 200,
    unit: "head",
    pricePerUnit: 45,
    grade: "Grade 1",
    county: "Kiambu",
    farmerName: "Mary Njeri",
    farmerVerified: true,
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=600&q=80",
    availableUntil: "2026-10-28",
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
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80",
    availableUntil: "2026-11-30",
    type: "demand",
  },
];

/* ── Interactive Mini Sparkline Graph ────────────────────────────── */
function MiniGraph({ data, trend }: { data: number[]; trend: "up" | "down" | "stable" }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const w = 62;
  const h = 22;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((val - min) / range) * (h - 6) - 3;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const pathD = `M ${points.join(" L ")}`;
  const areaD = `M ${points[0]} L ${points.join(" L ")} L ${w},${h} L 0,${h} Z`;
  const stroke = trend === "up" ? "#10b981" : trend === "down" ? "#f43f5e" : "#94a3b8";

  return (
    <svg width={w} height={h} className="shrink-0 overflow-visible opacity-90">
      <path d={areaD} fill={trend === "up" ? "#10b98125" : trend === "down" ? "#f43f5e25" : "#94a3b820"} />
      <path d={pathD} fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function MarketplacePage() {
  const { language } = useThemeLanguage();
  const [listings, setListings] = useState<ProduceListing[]>([]);
  const [marketPrices, setMarketPrices] = useState<MarketPrice[]>(DEFAULT_MARKET_PRICES);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "sell" | "demand">("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price_asc" | "price_desc">("newest");

  const tickerRef = useRef<HTMLDivElement>(null);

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
          const mappedPrices = pricesRes.value.ticker.map((t: any, idx: number) => ({
            crop: t.crop,
            market: t.market || "Regional Hub",
            price: Number(t.price),
            unit: t.unit,
            change: t.change || "0.0%",
            trend: (t.trend || "stable") as "up" | "down" | "stable",
            history: DEFAULT_MARKET_PRICES[idx % DEFAULT_MARKET_PRICES.length]?.history || [t.price * 0.95, t.price * 0.98, t.price],
          }));
          if (mappedPrices.length > 0) setMarketPrices(mappedPrices);
        }

        let combined: ProduceListing[] = [...BASELINE_LISTINGS];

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
            image: l.image_url || l.image || getCropFallbackImage(l.crop_type || l.cropType),
            availableUntil: l.available_until || l.availableUntil || "2026-12-31",
            type: (l.type === "demand" ? "demand" : "sell") as "sell" | "demand",
            createdAt: l.created_at,
          }));

          combined = [...remoteMapped, ...combined];
        }

        // Merge local browser created listings
        try {
          const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
          const localMapped = local.map((l: any) => ({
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
            image: l.image_url || l.image || getCropFallbackImage(l.crop_type || l.cropType),
            availableUntil: l.available_until || "2026-12-31",
            type: (l.type === "demand" ? "demand" : "sell") as "sell" | "demand",
            createdAt: l.created_at,
          }));
          combined = [...localMapped, ...combined];
        } catch (e) {}

        const seen = new Set();
        const unique = combined.filter((item) => {
          if (seen.has(item.id)) return false;
          seen.add(item.id);
          return true;
        });

        if (alive) {
          setListings(unique.length > 0 ? unique : BASELINE_LISTINGS);
        }
      } catch (err) {
        console.warn("Marketplace fetch error:", err);
        if (alive) setListings(BASELINE_LISTINGS);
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

  const scrollTicker = (direction: "left" | "right") => {
    if (!tickerRef.current) return;
    const amount = direction === "left" ? -240 : 240;
    tickerRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] dark:bg-slate-950 transition-colors duration-200">
      {/* ────────────────────────── 1. UNIFIED APP HEADER ────────────────────────── */}
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />

      {/* ────────────────────────── 2. SUB-BAR & HERO ACTIONS ────────────────────────── */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight font-display">
              {language === "en" ? "AgriGenius Marketplace" : "Soko la AgriGenius"}
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium">
              {language === "en"
                ? "Direct farm-gate trade with verified Kenyan producers"
                : "Biashara ya moja kwa moja na wakulima waliothibitishwa"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/marketplace/my-listings"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition-all shadow-2xs"
            >
              <span>{language === "en" ? "My Listings" : "Mabango Yangu"}</span>
            </Link>
            <Link
              href="/marketplace/create"
              className="inline-flex items-center gap-1.5 bg-[#14532d] hover:bg-[#0f4023] text-white text-xs font-black px-3.5 py-2 rounded-xl shadow-xs active:scale-95 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>{language === "en" ? "Sell Produce" : "Uza Mazao"}</span>
            </Link>
          </div>
        </div>
      </div>

      {loading ? (
        <MarketplaceSkeleton />
      ) : (
        <main className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-4 pb-28 space-y-4 sm:space-y-5">
        {/* ────────────────────────── 3. LIVE COMMODITY PRICES CAROUSEL ────────────────────────── */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 p-3 sm:p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black tracking-tight text-slate-900 dark:text-white uppercase font-display">
                {language === "en" ? "Live Market Ticker" : "Bei za Soko Moja kwa Moja"}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                {language === "en" ? "Kenya Wholesale" : "Bei za Jumla"}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => scrollTicker("left")}
                aria-label="Scroll left"
                className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={() => scrollTicker("right")}
                aria-label="Scroll right"
                className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Scrolling Ticker Cards with Mini Graphs */}
          <div
            ref={tickerRef}
            className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar select-none scroll-smooth"
          >
            {marketPrices.map((item, idx) => {
              const isUp = item.trend === "up";
              const isDown = item.trend === "down";

              return (
                <div
                  key={idx}
                  className="min-w-[195px] sm:min-w-[215px] p-3 rounded-2xl bg-[#fafaf8] dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-800 shrink-0 hover:border-emerald-500/30 transition-all flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-xs font-black text-slate-900 dark:text-white truncate">
                      {item.crop}
                    </span>
                    <span
                      className={`text-[10px] font-black font-mono px-1.5 py-0.5 rounded-md flex items-center gap-0.5 ${
                        isUp
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                          : isDown
                          ? "bg-rose-500/15 text-rose-700 dark:text-rose-400"
                          : "bg-slate-200/60 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {isUp && "▲"}
                      {isDown && "▼"}
                      {item.change}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2 mt-1">
                    <div>
                      <p className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight">
                        KES {item.price.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium truncate">
                        /{item.unit}
                      </p>
                    </div>

                    <MiniGraph data={item.history} trend={item.trend} />
                  </div>

                  <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-2 pt-1.5 border-t border-slate-200/50 dark:border-slate-700/50">
                    📍 {item.market}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ────────────────────────── 4. SEARCH & CATEGORY FILTERS ────────────────────────── */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 p-3.5 sm:p-4 shadow-2xs space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1">
              <svg
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === "en"
                    ? "Search maize, tomatoes, onions, farmer, county..."
                    : "Tafuta mahindi, nyanya, vitunguu, kaunti..."
                }
                className="w-full bg-[#fafaf8] dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-900 dark:text-white rounded-xl pl-9 pr-3 py-2.5 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>

            {/* County Selector */}
            <select
              value={selectedCounty}
              onChange={(e) => setSelectedCounty(e.target.value)}
              className="bg-[#fafaf8] dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 rounded-xl px-3 py-2.5 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40"
            >
              <option value="">{language === "en" ? "All 47 Counties" : "Kaunti Zote 47"}</option>
              {KENYA_COUNTIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#fafaf8] dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 rounded-xl px-3 py-2.5 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40"
            >
              <option value="newest">{language === "en" ? "Newest First" : "Mpya Zaidi"}</option>
              <option value="price_asc">{language === "en" ? "Price: Low to High" : "Bei: Chini kuelekea Juu"}</option>
              <option value="price_desc">{language === "en" ? "Price: High to Low" : "Bei: Juu kuelekea Chini"}</option>
            </select>
          </div>

          {/* Sub-Filters: Type Tabs & Category Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1 bg-slate-100/90 dark:bg-slate-800/90 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "all"
                    ? "bg-white dark:bg-slate-900 text-[#14532d] dark:text-emerald-400 shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                {language === "en" ? "All" : "Yote"} ({listings.length})
              </button>
              <button
                onClick={() => setActiveTab("sell")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "sell"
                    ? "bg-white dark:bg-slate-900 text-[#14532d] dark:text-emerald-400 shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                🌾 {language === "en" ? "For Sale" : "Inauzwa"} ({listings.filter((x) => x.type === "sell").length})
              </button>
              <button
                onClick={() => setActiveTab("demand")}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                  activeTab === "demand"
                    ? "bg-white dark:bg-slate-900 text-[#14532d] dark:text-emerald-400 shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                🏢 {language === "en" ? "Demands" : "Mahitaji"} ({listings.filter((x) => x.type === "demand").length})
              </button>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold shrink-0 flex items-center gap-1 transition-all active:scale-95 ${
                      isSelected
                        ? "bg-[#14532d] text-white shadow-2xs"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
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

        {/* ────────────────────────── 5. AMAZON-STYLE 2-BY-2 PRODUCT CARDS ────────────────────────── */}
        <section>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
              {filteredListings.map((item) => (
                <Link
                  key={item.id}
                  href={`/marketplace/${item.id}`}
                  className="group bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-2xs hover:shadow-md hover:border-emerald-500/30 transition-all flex flex-col active:scale-[0.98]"
                >
                  {/* Photo Container with Amazon-style compact ratio */}
                  <div className="relative aspect-[4/3] w-full bg-slate-100 dark:bg-slate-800 overflow-hidden flex items-center justify-center">
                    <img
                      src={item.image || getCropFallbackImage(item.cropType)}
                      alt={item.cropType}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 relative z-10"
                      onError={(e) => {
                        const fallback = getCropFallbackImage(item.cropType);
                        if (e.currentTarget.src !== fallback) {
                          e.currentTarget.src = fallback;
                        }
                      }}
                    />
                    {/* Fallback decorative gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-forest-900 to-slate-900 flex items-center justify-center text-white text-xl font-black select-none" style={{ zIndex: -1 }}>
                      {item.cropType.slice(0, 2).toUpperCase()}
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-20" />

                    {/* Top Left: Type Pill */}
                    <div className="absolute top-2 left-2 z-20">
                      <span
                        className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md text-white shadow-xs ${
                          item.type === "demand" ? "bg-amber-600" : "bg-emerald-700"
                        }`}
                      >
                        {item.type === "demand" ? "Demand" : "Ready"}
                      </span>
                    </div>

                    {/* Top Right: Grade Pill */}
                    <div className="absolute top-2 right-2 z-20">
                      <span className="text-[10px] font-bold bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-800 dark:text-slate-200 px-1.5 py-0.5 rounded-md shadow-2xs">
                        {item.grade}
                      </span>
                    </div>

                    {/* Quantity Badge on bottom of image */}
                    <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-white text-[10px] font-semibold drop-shadow-sm z-20">
                      <span className="truncate">📍 {item.county}</span>
                      <span className="font-bold shrink-0">{item.quantity} {item.unit}</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-2.5 sm:p-3 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="font-black text-xs sm:text-sm text-slate-900 dark:text-white leading-tight truncate">
                        {item.cropType}
                      </h3>
                      <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.variety || "Standard Grade"}
                      </p>
                    </div>

                    {/* Price and Action Section */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-1">
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase block leading-none">
                          Price
                        </span>
                        <p className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-400 leading-tight">
                          KES {item.pricePerUnit.toLocaleString()}
                          <span className="text-[9px] font-medium text-slate-400 dark:text-slate-500 ml-0.5">
                            /{item.unit.split(" ")[0]}
                          </span>
                        </p>
                      </div>

                      {/* Small WhatsApp / Action glyph */}
                      <div className="w-7 h-7 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#14532d] dark:text-emerald-300 flex items-center justify-center shrink-0 group-hover:bg-[#14532d] group-hover:text-white transition-colors">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

          {/* Empty State */}
          {filteredListings.length === 0 && !loading && (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 mt-4 p-6">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400 mb-3 text-xl">
                🔍
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {language === "en" ? "No produce matches your filters" : "Hakuna mazao yanayolingana"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                {language === "en"
                  ? "Try selecting a different county or category, or create a new listing."
                  : "Jaribu kuchagua kaunti au aina nyingine, au ongeza tangazo jipya."}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedCounty("");
                  setSearchQuery("");
                  setActiveTab("all");
                }}
                className="mt-4 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl transition-all"
              >
                {language === "en" ? "Reset All Filters" : "Weka Upya Vichujio"}
              </button>
            </div>
          )}
        </section>
      </main>
      )}
    </div>
  );
}
