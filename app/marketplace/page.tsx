"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import { api } from "@/lib/api/client";
import { CROPS, CROP_CATEGORIES, KENYA_COUNTIES } from "@/lib/data/crops";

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
}

const MOCK_LISTINGS: ProduceListing[] = [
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
    image: "/assets/barn_maize.png",
    availableUntil: "2026-10-15",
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
    image: "/assets/crop_tomatoes.png",
    availableUntil: "2026-09-30",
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
    image: "/assets/red_onions.png",
    availableUntil: "2026-10-05",
    type: "sell",
  },
  {
    id: "lst-4",
    cropType: "Coffee",
    variety: "Arabica AA Washed",
    quantity: 40,
    unit: "90kg bag",
    pricePerUnit: 14500,
    grade: "Grade 1",
    county: "Nyeri",
    farmerName: "Nyeri Highlands Co-op",
    farmerVerified: true,
    image: "/assets/coffee_berries.png",
    availableUntil: "2026-11-20",
    type: "sell",
  },
  {
    id: "lst-5",
    cropType: "Beans",
    variety: "Rosecoco (Nyayo)",
    quantity: 45,
    unit: "90kg bag",
    pricePerUnit: 7800,
    grade: "Grade 2",
    county: "Machakos",
    farmerName: "Mutua Kavisi",
    farmerVerified: false,
    image: "/assets/crop_beans.png",
    availableUntil: "2026-10-12",
    type: "sell",
  },
  {
    id: "lst-6",
    cropType: "Bananas",
    variety: "Grand Nain Cavendish",
    quantity: 150,
    unit: "crate",
    pricePerUnit: 1200,
    grade: "Grade 1",
    county: "Kisii",
    farmerName: "Bosire Mogaka",
    farmerVerified: true,
    image: "/assets/bananas.png",
    availableUntil: "2026-09-28",
    type: "sell",
  },
  {
    id: "dem-1",
    cropType: "White Maize",
    variety: "Any Dry Grain (<13.5% moisture)",
    quantity: 500,
    unit: "90kg bag",
    pricePerUnit: 3900,
    grade: "Grade 1 or 2",
    county: "Nairobi",
    farmerName: "Unga Millers Ltd (Buyer)",
    farmerVerified: true,
    image: "/assets/grain_closeup.png",
    availableUntil: "2026-10-31",
    type: "demand",
  },
];

export default function MarketplacePage() {
  const [listings, setListings] = useState<ProduceListing[]>(MOCK_LISTINGS);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"all" | "sell" | "demand">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCounty, setSelectedCounty] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price_asc" | "price_desc">("newest");

  useEffect(() => {
    let isMounted = true;
    async function fetchRealListings() {
      try {
        setLoading(true);
        const res = await api.listings.getAll();
        if (res && res.listings && isMounted) {
          const mapped: ProduceListing[] = res.listings.map((l: any) => ({
            id: l.id,
            cropType: l.crop_type || l.cropType,
            variety: l.variety || "",
            quantity: Number(l.quantity) || 0,
            unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
            pricePerUnit: Number(l.asking_price_per_unit) || Number(l.pricePerUnit) || 0,
            grade: l.grade || "Grade 1",
            county: l.county || "Kenya",
            farmerName: l.farmer_name || l.farmerName || "Local Farmer",
            farmerVerified: Boolean(l.farmer_verified ?? l.farmerVerified),
            image: l.image_url || l.image || "/assets/barn_maize.png",
            availableUntil: l.available_until || l.availableUntil || "2026-12-31",
            type: (l.type === "demand" ? "demand" : "sell") as "sell" | "demand",
          }));

          // Merge any client-created demo listings from localStorage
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
              image: l.image_url || "/assets/barn_maize.png",
              availableUntil: l.available_until || "2026-12-31",
              type: "sell" as const,
            }));
            const combined = [...localMapped, ...mapped];
            const seen = new Set();
            const unique = combined.filter((item) => {
              if (seen.has(item.id)) return false;
              seen.add(item.id);
              return true;
            });
            if (unique.length > 0) {
              setListings(unique);
            }
          } catch (e) {
            if (mapped.length > 0) setListings(mapped);
          }
        }
      } catch (err) {
        console.warn("Could not load remote listings, fallback to baseline:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchRealListings();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredListings = listings.filter((item) => {
    if (activeTab === "sell" && item.type !== "sell") return false;
    if (activeTab === "demand" && item.type !== "demand") return false;
    if (selectedCounty && item.county !== selectedCounty) return false;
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
  }).sort((a, b) => {
    if (sortBy === "price_asc") return a.pricePerUnit - b.pricePerUnit;
    if (sortBy === "price_desc") return b.pricePerUnit - a.pricePerUnit;
    return 0;
  });

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4">
          <div>
            <span className="text-xs font-semibold tracking-wider text-forest-700 uppercase bg-forest-100 px-2.5 py-1 rounded-full">
              PostGIS Verified Market
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2 font-display">
              Kenya Produce Exchange
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Direct trade between verified farmers and institutional wholesale buyers.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/marketplace/create/step-1"
              className="inline-flex items-center gap-2 bg-forest-800 hover:bg-forest-900 text-white font-medium text-sm px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Sell Produce</span>
            </Link>
            <Link
              href="/marketplace/demands/create"
              className="inline-flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium text-sm px-4 py-2.5 rounded-xl transition-all shadow-2xs"
            >
              <svg className="w-4 h-4 text-forest-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Post Buyer Demand</span>
            </Link>
          </div>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-2xs mt-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search crop, variety, or farmer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-transparent transition-all"
              />
            </div>

            {/* County Select */}
            <div className="w-full md:w-56">
              <select
                value={selectedCounty}
                onChange={(e) => setSelectedCounty(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 transition-all text-gray-700"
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
            <div className="w-full md:w-48">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 transition-all text-gray-700"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Segmented Type Toggle */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "all"
                  ? "bg-forest-900 text-white shadow-2xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              All Listings ({MOCK_LISTINGS.length})
            </button>
            <button
              onClick={() => setActiveTab("sell")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "sell"
                  ? "bg-forest-900 text-white shadow-2xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              🌾 For Sale ({MOCK_LISTINGS.filter((x) => x.type === "sell").length})
            </button>
            <button
              onClick={() => setActiveTab("demand")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "demand"
                  ? "bg-forest-900 text-white shadow-2xs"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              🏢 Buyer Demands ({MOCK_LISTINGS.filter((x) => x.type === "demand").length})
            </button>

            <Link
              href="/marketplace/my-listings"
              className="ml-auto text-xs font-medium text-forest-700 hover:text-forest-900 flex items-center gap-1"
            >
              <span>My Active Listings</span>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
          {filteredListings.map((item) => (
            <Link
              key={item.id}
              href={`/marketplace/${item.id}`}
              className="group bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col"
            >
              {/* Card Image Banner */}
              <div className="relative h-44 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.cropType}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Badge top-left */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-full uppercase shadow-xs ${
                      item.type === "demand"
                        ? "bg-amber-500 text-white"
                        : "bg-forest-800 text-white"
                    }`}
                  >
                    {item.type === "demand" ? "Demand" : "Available"}
                  </span>
                </div>

                {/* Grade top-right */}
                <div className="absolute top-3 right-3">
                  <span className="text-[11px] font-medium bg-black/60 backdrop-blur-md text-white px-2 py-0.5 rounded-md">
                    {item.grade}
                  </span>
                </div>

                {/* Bottom title & price overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                  <div>
                    <h2 className="font-semibold text-lg drop-shadow-sm">{item.cropType}</h2>
                    <p className="text-xs text-gray-200 line-clamp-1">{item.variety}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-300 block">KES</span>
                    <span className="text-lg font-bold">
                      {item.pricePerUnit.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-gray-300"> /{item.unit}</span>
                  </div>
                </div>
              </div>

              {/* Card Details Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span className="flex items-center gap-1">
                      <svg className="w-3.5 h-3.5 text-forest-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {item.county} County
                    </span>
                    <span className="font-medium text-gray-900">
                      {item.quantity} {item.unit}s ready
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-forest-100 flex items-center justify-center text-[10px] font-bold text-forest-800">
                        {item.farmerName.charAt(0)}
                      </div>
                      <span className="text-gray-700 font-medium truncate max-w-[120px]">
                        {item.farmerName}
                      </span>
                      {item.farmerVerified && (
                        <svg className="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>

                    <span className="text-[11px] text-gray-400">
                      Until {new Date(item.availableUntil).toLocaleDateString("en-KE", { month: "short", day: "numeric" })}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs text-forest-700 font-medium group-hover:text-forest-900">
                  <span>View Details & Order</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 mt-6">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto text-gray-400 mb-3">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-gray-900">No produce matches your filters</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              Try adjusting your county or search criteria, or create a buyer demand request.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
