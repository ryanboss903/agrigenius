"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import LocationPill from "@/components/ui/LocationPill";
import UserAvatar from "@/components/ui/UserAvatar";

// 3-Day Agricultural Micro-climate forecast
const WEATHER_DAYS = [
  {
    day: "Today",
    date: "Sep 21",
    temp: "24°C",
    minTemp: "14°C",
    condition: "Sunny & Clear",
    icon: "☀️",
    rain: "0.0 mm",
    humidity: "58%",
    wind: "11 km/h",
    advisory: "Ideal conditions for fungicide / foliar spraying and sun drying.",
    advisoryType: "good",
  },
  {
    day: "Tomorrow",
    date: "Sep 22",
    temp: "22°C",
    minTemp: "15°C",
    condition: "Scattered Showers",
    icon: "🌦️",
    rain: "6.5 mm",
    humidity: "74%",
    wind: "14 km/h",
    advisory: "Afternoon showers expected. Complete harvesting by 1:00 PM.",
    advisoryType: "warning",
  },
  {
    day: "Wednesday",
    date: "Sep 23",
    temp: "20°C",
    minTemp: "13°C",
    condition: "Heavy Highland Rain",
    icon: "🌧️",
    rain: "22.0 mm",
    humidity: "86%",
    wind: "18 km/h",
    advisory: "High moisture alert. Protect dried grains in sealed hermetic storage.",
    advisoryType: "alert",
  },
];

// Market Prices Ticker (Commodity Exchange Nasdaq/Forex Style)
const COMMODITY_PRICES = [
  {
    crop: "Dry White Maize",
    unit: "90kg bag",
    price: 3850,
    change: "+3.2%",
    trend: "up",
    market: "Wakulima / Eldoret",
    high: 3950,
    low: 3750,
  },
  {
    crop: "Red Creole Onions",
    unit: "90kg bag",
    price: 5400,
    change: "+6.5%",
    trend: "up",
    market: "Kajiado / Nairobi",
    high: 5600,
    low: 5100,
  },
  {
    crop: "Cal-J Tomatoes",
    unit: "Wood crate",
    price: 4200,
    change: "-2.1%",
    trend: "down",
    market: "Kirinyaga / Kagio",
    high: 4400,
    low: 4100,
  },
  {
    crop: "Arabica AA Coffee",
    unit: "50kg parchment",
    price: 14800,
    change: "+1.8%",
    trend: "up",
    market: "Nairobi Auction",
    high: 15100,
    low: 14400,
  },
  {
    crop: "Rosecoco Beans",
    unit: "90kg bag",
    price: 7800,
    change: "+4.0%",
    trend: "up",
    market: "Machakos / Machakos",
    high: 8000,
    low: 7500,
  },
  {
    crop: "Irish Potatoes (Shangi)",
    unit: "50kg sack",
    price: 2900,
    change: "0.0%",
    trend: "flat",
    market: "Nyandarua / Kinangop",
    high: 3000,
    low: 2850,
  },
  {
    crop: "Sukuma Wiki (Kale)",
    unit: "Extended bag",
    price: 1250,
    change: "+5.1%",
    trend: "up",
    market: "Kiambu / Wangige",
    high: 1300,
    low: 1180,
  },
  {
    crop: "Hass Avocado",
    unit: "4kg carton",
    price: 950,
    change: "+2.7%",
    trend: "up",
    market: "Murang'a / Export Hub",
    high: 1000,
    low: 900,
  },
];

// Seeded Market Produce Listings (At least 5)
const SEEDED_LISTINGS = [
  {
    id: "lst-1",
    crop: "Maize",
    variety: "H614D Highland White",
    quantity: 120,
    unit: "90kg bag",
    price: 3800,
    county: "Trans Nzoia",
    farmer: "Samuel Kipchoge",
    verified: true,
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80",
    grade: "Grade 1",
  },
  {
    id: "lst-2",
    crop: "Tomatoes",
    variety: "Cal-J Premium Red",
    quantity: 65,
    unit: "crate",
    price: 4200,
    county: "Kirinyaga",
    farmer: "Grace Wanjiku",
    verified: true,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80",
    grade: "Grade 1",
  },
  {
    id: "lst-3",
    crop: "Onions",
    variety: "Red Creole Cured",
    quantity: 80,
    unit: "90kg bag",
    price: 5200,
    county: "Kajiado",
    farmer: "Daniel Ole Metito",
    verified: true,
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80",
    grade: "Grade 1",
  },
  {
    id: "lst-4",
    crop: "Coffee",
    variety: "Arabica AA Washed",
    quantity: 40,
    unit: "90kg bag",
    price: 14500,
    county: "Nyeri",
    farmer: "Nyeri Highlands Co-op",
    verified: true,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    grade: "Grade 1",
  },
  {
    id: "lst-5",
    crop: "Beans",
    variety: "Rosecoco (Nyayo)",
    quantity: 45,
    unit: "90kg bag",
    price: 7800,
    county: "Machakos",
    farmer: "Mutua Kavisi",
    verified: false,
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=600&q=80",
    grade: "Grade 2",
  },
  {
    id: "lst-6",
    crop: "Bananas",
    variety: "Grand Nain Cavendish",
    quantity: 150,
    unit: "crate",
    price: 1200,
    county: "Kisii",
    farmer: "Bosire Mogaka",
    verified: true,
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80",
    grade: "Grade 1",
  },
];

const ACTION_CARDS = [
  {
    href: "/marketplace/create/step-1",
    title: "Sell Produce",
    description: "Post harvest for wholesale buyers",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#134e36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    bg: "bg-forest-100",
  },
  {
    href: "/scan",
    title: "Disease Scan",
    description: "Instant AI leaf diagnosis",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    bg: "bg-amber-100",
  },
  {
    href: "/farm",
    title: "Soil & Weather",
    description: "County soil pH & agronomy",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
      </svg>
    ),
    bg: "bg-sky-100",
  },
  {
    href: "/assistant",
    title: "Daktari AI",
    description: "Agronomist chat assistant",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#134e36" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    bg: "bg-emerald-100",
  },
  {
    href: "/marketplace/demands/create",
    title: "Buyer Demands",
    description: "Direct millers purchasing",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    bg: "bg-purple-100",
  },
];

export default function HomePage() {
  const { user } = useAuth();
  const [selectedWeatherDay, setSelectedWeatherDay] = useState(0);
  const [weatherDays, setWeatherDays] = useState(WEATHER_DAYS);
  const [commodityPrices, setCommodityPrices] = useState(COMMODITY_PRICES);
  const [featuredListings, setFeaturedListings] = useState(SEEDED_LISTINGS);
  const [weatherSource, setWeatherSource] = useState("Open-Meteo");
  const [pricesSource, setPricesSource] = useState("KAMIS / WFP");

  const farmerName = user?.full_name || "Samuel Kipchoge";
  const farmerCounty = user?.county || "Trans Nzoia";
  const verified = user?.verified ?? true;

  useEffect(() => {
    let isMounted = true;

    // 1. Fetch real micro-climate weather from Open-Meteo proxy
    async function loadRealWeather() {
      try {
        const res = await api.weather.getForecast(farmerCounty);
        if (res && res.forecast && Array.isArray(res.forecast) && isMounted) {
          const mapped = res.forecast.map((f: any, idx: number) => ({
            day: idx === 0 ? "Today" : idx === 1 ? "Tomorrow" : f.day || "Day 3",
            date: f.date || "",
            temp: `${f.maxTemp ?? f.temp ?? 23}°C`,
            minTemp: `${f.minTemp ?? 14}°C`,
            condition: f.condition || "Clear",
            icon: f.icon || "☀️",
            rain: `${f.rain ?? 0} mm`,
            humidity: `${f.humidity ?? 60}%`,
            wind: `${f.wind ?? 12} km/h`,
            advisory: f.advisory || "Standard field conditions.",
            advisoryType: f.advisoryType || "good",
          }));
          if (mapped.length > 0) {
            setWeatherDays(mapped);
            setWeatherSource("Open-Meteo Live");
          }
        }
      } catch (e) {
        console.warn("Using offline weather baseline:", e);
      }
    }

    // 2. Fetch real Kenya market prices ticker (KAMIS/WFP)
    async function loadRealMarketPrices() {
      try {
        const res = await api.marketPrices.getTicker();
        if (res && res.ticker && Array.isArray(res.ticker) && isMounted) {
          const mapped = res.ticker.map((item: any) => ({
            crop: item.crop,
            unit: item.unit,
            price: Number(item.price),
            change: item.change,
            trend: item.trend,
            market: item.market,
            high: Number(item.high),
            low: Number(item.low),
          }));
          if (mapped.length > 0) {
            setCommodityPrices(mapped);
            setPricesSource("KAMIS / WFP Real Feed");
          }
        }
      } catch (e) {
        console.warn("Using offline market baseline:", e);
      }
    }

    // 3. Fetch real produce listings (DB + demo seeds)
    async function loadRealListings() {
      try {
        const res = await api.listings.getAll();
        if (res && res.listings && Array.isArray(res.listings) && isMounted) {
          const mapped = res.listings.slice(0, 6).map((l: any) => ({
            id: l.id,
            crop: l.crop_type || l.crop,
            variety: l.variety || "",
            quantity: Number(l.quantity) || 50,
            unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
            price: Number(l.asking_price_per_unit) || Number(l.price) || 3500,
            county: l.county || "Trans Nzoia",
            farmer: l.farmer_name || l.farmer || "Local Farmer",
            verified: Boolean(l.farmer_verified ?? l.verified ?? true),
            image: l.image_url || l.image || "/assets/barn_maize.png",
            grade: l.grade || "Grade 1",
          }));

          // Merge any client-created local listings from localStorage
          try {
            const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
            const localMapped = local.map((l: any) => ({
              id: l.id,
              crop: l.crop_type,
              variety: l.variety || "",
              quantity: Number(l.quantity) || 50,
              unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
              price: Number(l.asking_price_per_unit) || 3500,
              county: l.county || "Trans Nzoia",
              farmer: l.farmer_name || "My Farm Produce",
              verified: true,
              image: l.image_url || "/assets/barn_maize.png",
              grade: l.grade || "Grade 1",
            }));
            const combined = [...localMapped, ...mapped];
            const seen = new Set();
            const unique = combined.filter((item) => {
              if (seen.has(item.id)) return false;
              seen.add(item.id);
              return true;
            });
            if (unique.length > 0) {
              setFeaturedListings(unique.slice(0, 6));
            }
          } catch {
            if (mapped.length > 0) setFeaturedListings(mapped);
          }
        }
      } catch (e) {
        console.warn("Using offline listings baseline:", e);
      }
    }

    loadRealWeather();
    loadRealMarketPrices();
    loadRealListings();

    return () => {
      isMounted = false;
    };
  }, [farmerCounty]);

  const currentWeather = weatherDays[selectedWeatherDay] || weatherDays[0];

  return (
    <div className="min-h-screen bg-sand-50 pb-28">
      {/* 1. DISTINCT MOBILE TOP NAVBAR (Hidden on desktop to avoid duplicate navbar) */}
      <header className="md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 px-4 py-2.5 shadow-2xs">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          {/* Brand Logo & Name */}
          <Link href="/home" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 rounded-xl bg-forest-800 flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20h10" />
                <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
              </svg>
            </div>
            <span className="font-extrabold text-base text-slate-900 tracking-tight font-display flex items-center gap-1">
              AgriGenius
              <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1 py-0.2 rounded">
                KE
              </span>
            </span>
          </Link>

          {/* Interactive Live Location Pill & Notifications & Avatar */}
          <div className="flex items-center gap-2">
            <LocationPill compact />

            {/* Notification bell */}
            <Link
              href="/notifications"
              className="relative w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors shrink-0"
              aria-label="Notifications"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </Link>

            {/* Dynamic User Avatar (No Mock Image) */}
            <Link href="/profile" className="shrink-0 active:scale-95 transition-transform">
              <UserAvatar name={farmerName} size="xs" showBadge={verified} />
            </Link>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 space-y-7">
        {/* 2. MAGNIFICENT HERO SECTION WITH WEATHER CAROUSEL */}
        <section className="relative rounded-3xl overflow-hidden shadow-sm border border-forest-900/10 text-white">
          {/* Background image & deep agricultural gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-900 to-forest-800" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-600/20 via-transparent to-transparent opacity-60 pointer-events-none" />

          <div className="relative p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Left side: Farmer greeting */}
            <div className="space-y-3 max-w-lg">
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full backdrop-blur-md border border-emerald-400/20 uppercase">
                  Kenya Agricultural Network
                </span>
                {verified && (
                  <span className="inline-flex items-center gap-1 bg-white/10 backdrop-blur-md text-emerald-300 text-[11px] font-medium px-2 py-0.5 rounded-full">
                    ✓ Verified Farmer
                  </span>
                )}
              </div>

              <div>
                <p className="text-xs text-emerald-200/80 font-medium">Good morning,</p>
                <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white mt-0.5">
                  {farmerName} 👋
                </h1>
                <p className="text-xs sm:text-sm text-emerald-100/80 mt-1 leading-relaxed">
                  Field conditions in <strong className="text-white">{farmerCounty}</strong> are primed for active trade and crop monitoring today.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <Link
                  href="/scan"
                  className="bg-emerald-500 hover:bg-emerald-400 text-forest-950 text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  </svg>
                  <span>Scan Leaf for Disease</span>
                </Link>
                <Link
                  href="/marketplace/create/step-1"
                  className="bg-white/15 hover:bg-white/25 text-white text-xs font-semibold px-4 py-2.5 rounded-xl backdrop-blur-md border border-white/20 transition-all"
                >
                  + Sell Produce
                </Link>
              </div>
            </div>

            {/* Right side: 3-Day Weather Carousel Card */}
            <div className="w-full lg:w-96 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3">
              {/* Carousel Day Selectors */}
              <div className="flex items-center justify-between pb-2 border-b border-white/15">
                <div className="flex items-center gap-1.5">
                  {weatherDays.map((w, idx) => (
                    <button
                      key={w.day}
                      onClick={() => setSelectedWeatherDay(idx)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        selectedWeatherDay === idx
                          ? "bg-white text-forest-900 shadow-sm"
                          : "text-emerald-100/70 hover:bg-white/10"
                      }`}
                    >
                      {w.day}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-emerald-200/90 font-mono bg-white/10 px-2 py-0.5 rounded-full">
                  ⚡ {weatherSource}
                </span>
              </div>

              {/* Active Weather Status */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{currentWeather.icon}</span>
                  <div>
                    <span className="text-2xl font-bold font-display text-white">
                      {currentWeather.temp}
                    </span>
                    <p className="text-xs text-emerald-100/90 font-medium">
                      {currentWeather.condition}
                    </p>
                  </div>
                </div>

                <div className="text-right text-[11px] text-emerald-100/80 space-y-0.5">
                  <p>Rain: <strong className="text-white">{currentWeather.rain}</strong></p>
                  <p>Humidity: <strong className="text-white">{currentWeather.humidity}</strong></p>
                  <p>Wind: <strong className="text-white">{currentWeather.wind}</strong></p>
                </div>
              </div>

              {/* Agronomic Advisory Pill */}
              <div className="p-2.5 rounded-xl bg-black/25 border border-white/10 text-xs text-emerald-100 flex items-start gap-2">
                <span className="text-sm shrink-0">💡</span>
                <span className="text-[11px] leading-snug">
                  {currentWeather.advisory}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. QUICK ACTIONS MODULE */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Essential Field Tools
            </h2>
            <Link href="/farm" className="text-xs font-semibold text-forest-800 hover:text-forest-950">
              Farm Hub →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {ACTION_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all active:scale-[0.98] group flex flex-col justify-between"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl ${card.bg} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
                    {card.icon}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{card.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">{card.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. MARKET PRICES MODULE (NASDAQ / FOREX STYLE TICKER CAROUSEL) */}
        <section className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 font-display">
                Kenya Wholesale Produce Index
              </h2>
            </div>
            <span className="text-[11px] text-slate-500 font-mono bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full border border-emerald-200">
              ⚡ {pricesSource}
            </span>
          </div>

          {/* Horizontally scrolling commodity cards */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar">
            {commodityPrices.map((item, idx) => {
              const isUp = item.trend === "up";
              const isDown = item.trend === "down";
              return (
                <div
                  key={idx}
                  className="min-w-[190px] sm:min-w-[210px] p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs shrink-0 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-1 mb-1">
                    <span className="text-xs font-bold text-slate-900 line-clamp-1">
                      {item.crop}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-1.5 py-0.2 rounded-md font-mono ${
                        isUp
                          ? "bg-emerald-100 text-emerald-800"
                          : isDown
                          ? "bg-red-100 text-red-800"
                          : "bg-slate-200 text-slate-700"
                      }`}
                    >
                      {item.change}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-1">
                      <span className="text-base font-extrabold text-slate-900 font-display">
                        KES {item.price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400">/{item.unit}</span>
                    </div>

                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>L: {item.low}</span>
                      <span>H: {item.high}</span>
                    </div>

                    <p className="text-[10px] text-forest-800 font-medium truncate pt-1 border-t border-slate-200/60 mt-1">
                      📍 {item.market}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. NEARBY MARKET PRODUCE LISTINGS (AT LEAST 5 SEEDED) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 font-display">
                Featured Farm Harvests
              </h2>
              <p className="text-xs text-slate-500">
                Verified smallholder crops available for immediate farm-gate collection
              </p>
            </div>
            <Link
              href="/marketplace"
              className="text-xs font-bold text-forest-800 hover:text-forest-950 flex items-center gap-1"
            >
              <span>View All</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredListings.map((item) => (
              <Link
                key={item.id}
                href={`/marketplace/${item.id}`}
                className="group rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.crop}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5 bg-forest-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.grade}
                  </div>
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-baseline justify-between text-white">
                    <div>
                      <h3 className="font-bold text-base">{item.crop}</h3>
                      <p className="text-[11px] text-slate-200">{item.variety}</p>
                    </div>
                    <span className="font-extrabold text-sm">
                      KES {item.price.toLocaleString()}
                      <span className="text-[10px] font-normal text-slate-300"> /{item.unit}</span>
                    </span>
                  </div>
                </div>

                <div className="p-3.5 flex items-center justify-between text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <span className="text-forest-700">📍</span>
                    <span className="font-medium text-slate-800">{item.county} County</span>
                    {item.verified && (
                      <span className="text-emerald-600 font-bold" title="Verified Farmer">
                        ✓
                      </span>
                    )}
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">
                    {item.quantity} {item.unit}s
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. RECENT CROP HEALTH DIAGNOSTICS */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 font-display">
              Recent Crop AI Diagnoses
            </h2>
            <Link href="/scan/history" className="text-xs font-semibold text-forest-800 hover:underline">
              Scan Records →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/scan/result?crop=maize"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-sm transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                  <img src="/assets/scan_mln.png" alt="Maize MLN" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-xs text-slate-900">Maize Leaf Infection</h3>
                    <span className="text-[10px] font-bold bg-red-100 text-red-800 px-1.5 py-0.2 rounded-full">
                      High Severity
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">Maize Lethal Necrosis (96.8% match)</p>
                  <p className="text-[10px] text-forest-700 font-medium mt-0.5">Neem & Vector spray prescribed</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">→</span>
            </Link>

            <Link
              href="/scan/result?crop=tomato"
              className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-sm transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
                  <img src="/assets/scan_blight.png" alt="Tomato Blight" className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-xs text-slate-900">Tomato Leaf Blight</h3>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded-full">
                      Moderate
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">Late Blight / Phytophthora (94.2%)</p>
                  <p className="text-[10px] text-forest-700 font-medium mt-0.5">Copper oxychloride recommended</p>
                </div>
              </div>
              <span className="text-xs text-slate-400">→</span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
