"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";
import { api } from "@/lib/api/client";
import UserAvatar from "@/components/ui/UserAvatar";
import { HomeSkeleton } from "@/components/ui/Skeleton";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import LocationSelectorModal from "@/components/ui/LocationSelectorModal";
import { getCropFallbackImage } from "@/lib/data/crops";
import { detectRealLocation, saveCachedLocation, getCachedLocation } from "@/lib/utils/location";

/* ─── Fallback data ──────────────────────────────────────────────── */

const WEATHER_FALLBACK = [
  {
    day: "Today",
    date: "",
    temp: "24",
    minTemp: "14",
    condition: "Sunny & Clear",
    rain: "0.0",
    humidity: "58",
    wind: "11",
    advisory: "Ideal conditions for spraying and sun drying.",
    advisoryType: "good",
  },
  {
    day: "Tomorrow",
    date: "",
    temp: "22",
    minTemp: "15",
    condition: "Scattered Showers",
    rain: "6.5",
    humidity: "74",
    wind: "14",
    advisory: "Afternoon showers expected. Complete harvesting by 1:00 PM.",
    advisoryType: "warning",
  },
  {
    day: "Wednesday",
    date: "",
    temp: "20",
    minTemp: "13",
    condition: "Heavy Highland Rain",
    rain: "22.0",
    humidity: "86",
    wind: "18",
    advisory: "High moisture alert. Protect dried grains in sealed hermetic storage.",
    advisoryType: "alert",
  },
];

const COMMODITY_FALLBACK = [
  { crop: "Dry White Maize", unit: "90kg bag", price: 3850, change: "+3.2%", trend: "up", market: "Wakulima / Eldoret", high: 3950, low: 3750 },
  { crop: "Red Creole Onions", unit: "90kg bag", price: 5400, change: "+6.5%", trend: "up", market: "Kajiado / Nairobi", high: 5600, low: 5100 },
  { crop: "Cal-J Tomatoes", unit: "Wood crate", price: 4200, change: "-2.1%", trend: "down", market: "Kirinyaga / Kagio", high: 4400, low: 4100 },
  { crop: "Arabica AA Coffee", unit: "50kg parchment", price: 14800, change: "+1.8%", trend: "up", market: "Nairobi Auction", high: 15100, low: 14400 },
  { crop: "Rosecoco Beans", unit: "90kg bag", price: 7800, change: "+4.0%", trend: "up", market: "Machakos", high: 8000, low: 7500 },
];

const LISTING_FALLBACK = [
  { id: "lst-1", crop: "Maize", variety: "H614D Highland White", quantity: 120, unit: "90kg bag", price: 3800, county: "Trans Nzoia", farmer: "Samuel Kipchoge", verified: true, image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80" },
  { id: "lst-2", crop: "Tomatoes", variety: "Cal-J Premium Red", quantity: 65, unit: "crate", price: 4200, county: "Kirinyaga", farmer: "Grace Wanjiku", verified: true, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80" },
  { id: "lst-3", crop: "Onions", variety: "Red Creole Cured", quantity: 80, unit: "90kg bag", price: 5200, county: "Kajiado", farmer: "Daniel Ole Metito", verified: true, image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80" },
];

/* ─── Soil & Farm Regional Data ────────────────────────────────────── */

const SOIL_REGIONAL_DATA: Record<string, any> = {
  "Trans Nzoia": {
    soilType: "Deep Nitisols (Humic Volcanic Clay Loam)",
    phRange: "5.8 – 6.2 (Slightly Acidic)",
    organicMatter: "Medium–High (3.4%)",
    drainage: "Well drained, high water-holding capacity",
    suitableCrops: ["Maize (H614D)", "Wheat", "Beans", "Irish Potatoes", "Sunflower"],
    fertilityGuidance:
      "Apply agricultural lime (1.5 tons/ha) every 3 seasons. Use NPK 23:23:0 at planting (50kg/acre) and CAN for top-dressing at 6 weeks.",
  },
  "Kirinyaga": {
    soilType: "Rich Volcanic Andosols & Alluvial Loam",
    phRange: "6.0 – 6.5 (Optimal)",
    organicMatter: "High (4.1%)",
    drainage: "Excellent with good nutrient retention",
    suitableCrops: ["Tomatoes", "French Beans", "Rice (Mwea)", "Coffee", "Bananas"],
    fertilityGuidance:
      "Supplement with compost manure (5 tons/acre) before planting. High response to foliar potassium during tomato fruit setting.",
  },
  "Uasin Gishu": {
    soilType: "Ferralsols & Humic Acrisols",
    phRange: "5.4 – 5.9 (Moderately Acidic)",
    organicMatter: "Moderate (2.8%)",
    drainage: "Moderate to deep",
    suitableCrops: ["Wheat", "Maize", "Barley", "Canola", "Dairy Pasture"],
    fertilityGuidance:
      "Soil acidity requires agricultural calcitic lime. Use DAP or Mavuno Planting Fertilizer followed by Urea/CAN top-dressing.",
  },
  "Murang'a": {
    soilType: "Humic Nitisols (Kikuyu Red Loam)",
    phRange: "5.5 – 6.2 (Balanced Acidic)",
    organicMatter: "High (3.8%)",
    drainage: "Deep and well-drained volcanic slopes",
    suitableCrops: ["Hass Avocado", "Coffee", "Tea", "French Beans", "Sweet Potatoes"],
    fertilityGuidance:
      "High phosphorus fixation requires micro-dosed planting phosphate. Mulch slopes to arrest erosion and maintain active mycelium.",
  },
  "Kiambu": {
    soilType: "Eutric Nitisols & Volcanic Loam",
    phRange: "5.8 – 6.4 (Fertile Highlands)",
    organicMatter: "High (3.9%)",
    drainage: "Free draining with superior water conservation",
    suitableCrops: ["Coffee", "Avocados", "Dairy Napier", "Tomatoes", "Cabbages"],
    fertilityGuidance:
      "Apply well-decomposed farmyard manure. Top-dress with CAN or ammonium sulphate after early rains.",
  },
  "Nyeri": {
    soilType: "Andosols & Mollic Nitisols",
    phRange: "5.6 – 6.2 (Sub-humid Highland)",
    organicMatter: "Very High (4.4%)",
    drainage: "Excellent structure on Aberdare/Mt Kenya slopes",
    suitableCrops: ["Arabica Coffee", "Highland Tea", "Irish Potatoes", "Horticulture"],
    fertilityGuidance:
      "Incorporate agricultural lime in tea/potato transitions. Regular foliar zinc and boron during flowering.",
  },
  "Nakuru": {
    soilType: "Vitric Andosols & Phaeozems",
    phRange: "6.2 – 6.8 (Neutral to Slightly Acidic)",
    organicMatter: "Moderate (3.1%)",
    drainage: "Light, porous volcanic ash with moderate retention",
    suitableCrops: ["Maize", "Irish Potatoes", "Wheat", "Barley", "Pyrethrum"],
    fertilityGuidance:
      "Apply Mavuno or NPK 17:17:17 at planting. Guard against light moisture stress with conservation tillage and crop residue cover.",
  },
  "Kisii": {
    soilType: "Deep Mollic Nitisols & Red Clay Loam",
    phRange: "5.2 – 5.8 (Strongly to Moderately Acidic)",
    organicMatter: "High (4.2%)",
    drainage: "High rainfall infiltration, steep ridge stability",
    suitableCrops: ["Tea", "Bananas (Matoke)", "Maize", "Finger Millet", "Avocados"],
    fertilityGuidance:
      "Acidity limits phosphorus availability; broadcast calcitic agricultural lime (2 tons/ha) before planting. High response to foliar magnesium.",
  },
  "Kakamega": {
    soilType: "Humic Ferralsols & Dystric Nitisols",
    phRange: "5.4 – 6.0 (Tropical Humid Acidic)",
    organicMatter: "Medium (3.3%)",
    drainage: "Deep, well-weathered red clay",
    suitableCrops: ["Sugarcane", "Maize", "Beans", "Indigenous Vegetables", "Soybeans"],
    fertilityGuidance:
      "Recharge soil organic carbon with green manure legumes. Use compound fertilizers enriched with sulfur (NPK+S).",
  },
  "Bungoma": {
    soilType: "Humic Acrisols & Ferralsols",
    phRange: "5.5 – 6.1 (Sub-humid Lake Basin)",
    organicMatter: "Medium (3.0%)",
    drainage: "Good permeability with deep root penetration",
    suitableCrops: ["Maize", "Sugarcane", "Sweet Potatoes", "Beans", "Groundnuts"],
    fertilityGuidance:
      "Split nitrogen application: 50% at 3 weeks, 50% at knee-high. Supplement with zinc sulfate for high-yield maize hybrids.",
  },
  "Kericho": {
    soilType: "Volcanic Andosols & Humic Nitisols",
    phRange: "4.8 – 5.5 (Acidic Highland)",
    organicMatter: "Very High (4.6%)",
    drainage: "Exceptional drainage under high rainfall regimes",
    suitableCrops: ["Tea", "Maize", "Dairy Pasture", "Irish Potatoes", "Cabbages"],
    fertilityGuidance:
      "NPK 25:5:5 or enriched blends for tea estates. Food crops require lime buffering to raise pH above 5.8.",
  },
  "Bomet": {
    soilType: "Phaeozems & Humic Nitisols",
    phRange: "5.6 – 6.2 (Sub-humid South Rift)",
    organicMatter: "High (3.7%)",
    drainage: "Deep loamy clay with high cation exchange",
    suitableCrops: ["Tea", "Maize", "Dairy Fodder", "Sweet Potatoes", "Onions"],
    fertilityGuidance:
      "High phosphorus response. Apply basal fertilizer 5cm beside seed furrow to prevent seed scorching.",
  },
  "Machakos": {
    soilType: "Chromic Luvisols & Ferric Ferralsols",
    phRange: "6.2 – 7.0 (Near Neutral Semi-Arid)",
    organicMatter: "Low–Medium (2.1%)",
    drainage: "Moderate, prone to surface crusting",
    suitableCrops: ["Pigeon Peas", "Green Grams (Ndengu)", "Drought Maize", "Cowpeas", "Mangoes"],
    fertilityGuidance:
      "Maximize moisture harvesting with tied ridges or zai pits. Combine 5 tons/ha boma manure with micro-dosed planting fertilizer.",
  },
  "Meru": {
    soilType: "Humic Andosols & Eutric Nitisols",
    phRange: "5.8 – 6.5 (Rich Volcanic Slopes)",
    organicMatter: "Very High (4.3%)",
    drainage: "Excellent permeability on eastern Mt Kenya slopes",
    suitableCrops: ["Miraa (Khat)", "Arabica Coffee", "Potatoes", "Bananas", "Macadamia"],
    fertilityGuidance:
      "High natural fertility. Maintain micronutrient balance (boron, zinc) and regular organic compost top-dressing.",
  },
  "Kilifi": {
    soilType: "Sandy Alluvial & Coastal Arenosols",
    phRange: "6.5 – 7.2 (Slightly Alkaline/Coastal)",
    organicMatter: "Low (1.4%)",
    drainage: "Excessive to rapid drainage, low moisture retention",
    suitableCrops: ["Cashew Nuts", "Coconuts", "Cassava", "Mangoes", "Cowpeas"],
    fertilityGuidance:
      "Heavy mulching essential to retain coastal humidity. Split fertilizer into 3-4 small applications to prevent leaching.",
  },
};

const DEFAULT_SOIL = {
  soilType: "Volcanic Loam with High Mineral Base",
  phRange: "6.0 – 6.5 (Balanced)",
  organicMatter: "Medium (3.2%)",
  drainage: "Well Drained",
  suitableCrops: ["Maize", "Beans", "Vegetables", "Potatoes"],
  fertilityGuidance:
    "Maintain organic mulch layer. Standard DAP/NPK basal application followed by nitrogenous top dressing during vegetative vigor.",
};

/* ─── Helpers ────────────────────────────────────────────────────── */

function getTimeGreeting(): { text: string; icon: string } {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) {
    return { text: "Good Morning", icon: "🌅" };
  }
  if (h >= 12 && h < 17) {
    return { text: "Good Afternoon", icon: "☀️" };
  }
  if (h >= 17 && h < 21) {
    return { text: "Good Evening", icon: "🌇" };
  }
  return { text: "Good Night", icon: "🌙" };
}

function getFormattedDate(): string {
  return new Date().toLocaleDateString("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getWeatherIcon(condition: string): string {
  const c = condition.toLowerCase();
  if (c.includes("rain") || c.includes("shower")) return "🌧";
  if (c.includes("cloud") || c.includes("overcast")) return "☁️";
  if (c.includes("storm") || c.includes("thunder")) return "⛈";
  if (c.includes("partly")) return "⛅";
  if (c.includes("fog") || c.includes("mist")) return "🌫";
  return "☀️";
}

/* ─── Quick actions ──────────────────────────────────────────────── */
const ACTIONS = [
  {
    href: "/marketplace/create/step-1",
    label: "Sell Produce",
    desc: "Post your harvest",
    bg: "bg-forest-50",
    color: "text-forest-800",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#134e36" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    href: "/scan",
    label: "Disease Scan",
    desc: "AI leaf diagnosis",
    bg: "bg-amber-50",
    color: "text-amber-800",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" />
      </svg>
    ),
  },
  {
    href: "#my-farm",
    label: "My Farm",
    desc: "Soil & Hub",
    bg: "bg-emerald-50",
    color: "text-emerald-800",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#134e36" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22v-9" />
        <path d="M12 13C12 7.5 7.5 7 7 7c0 5.5 5 6 5 6z" />
        <path d="M12 10c0-4.5 4.5-5 5-5 0 4.5-5 5-5 5z" />
      </svg>
    ),
  },
  {
    href: "/assistant",
    label: "Daktari AI",
    desc: "Ask an expert",
    bg: "bg-emerald-50",
    color: "text-emerald-800",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#065f46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

/* ═══════════════════════════════════════════════════════════════════ */
/*  DASHBOARD                                                        */
/* ═══════════════════════════════════════════════════════════════════ */
export default function HomePage() {
  const { user, token, updateUser } = useAuth();
  const { t, language, toggleLanguage } = useThemeLanguage();

  const [weatherDays, setWeatherDays] = useState(WEATHER_FALLBACK);
  const [commodityPrices, setCommodityPrices] = useState(COMMODITY_FALLBACK);
  const [listings, setListings] = useState(LISTING_FALLBACK);
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  const farmerName = user?.full_name || "Farmer";
  const firstName = farmerName.split(" ")[0];
  const farmerCounty = user?.county || "Trans Nzoia";
  const exactLocation =
    (user?.subcounty ? `${user.subcounty}, ${user.county || ""}` : "") ||
    ((user as any)?.sub_county ? `${(user as any).sub_county}, ${user?.county || ""}` : "") ||
    ((user as any)?.location ? `${(user as any).location}` : "") ||
    (user?.county ? `${user.county} County` : "Trans Nzoia, Kenya");
  const soilInfo = SOIL_REGIONAL_DATA[farmerCounty] || DEFAULT_SOIL;
  const autoDetectRan = useRef(false);

  /* ── Auto-detect GPS on page load (background, non-blocking) ── */
  useEffect(() => {
    if (autoDetectRan.current) return;
    autoDetectRan.current = true;

    const cached = getCachedLocation();
    const STALE_MS = 5 * 60 * 1000; // 5 minutes
    const isStale = !cached || !cached.timestamp || (Date.now() - cached.timestamp > STALE_MS);

    // Only auto-detect if location is stale or missing
    if (!isStale && cached?.county) return;

    (async () => {
      try {
        const loc = await detectRealLocation({ forceFresh: true, timeoutMs: 12000 });
        if (loc && loc.county) {
          saveCachedLocation(loc);
          // Update auth context so the whole app sees new location
          if (updateUser) {
            updateUser({
              county: loc.county,
              subcounty: loc.subcounty,
              latitude: loc.latitude,
              longitude: loc.longitude,
            });
          }
          // Sync to backend if logged in
          if (token) {
            api.users.updateMe(
              { county: loc.county, subcounty: loc.subcounty, latitude: loc.latitude, longitude: loc.longitude },
              token
            ).catch(() => {});
          }
        }
      } catch {
        // Silently fail — don't disturb the user
      }
    })();
  }, []);

  /* ── Load weather dynamically for county & coordinates ───────── */
  const fetchWeatherForLocation = async (
    countyName = farmerCounty,
    lat?: number | null,
    lng?: number | null
  ) => {
    try {
      const latitude = lat ?? user?.latitude ?? undefined;
      const longitude = lng ?? user?.longitude ?? undefined;
      const res = await api.weather.getForecast(countyName, latitude, longitude);
      if (res?.forecast && Array.isArray(res.forecast)) {
        const mapped = res.forecast.map((f: any, idx: number) => ({
          day: idx === 0 ? "Today" : idx === 1 ? "Tomorrow" : f.day || "Day 3",
          date: f.date || "",
          temp: String(f.maxTemp ?? f.temp ?? 23),
          minTemp: String(f.minTemp ?? 14),
          condition: f.condition || "Clear",
          rain: String(f.rain ?? 0),
          humidity: String(f.humidity ?? 60),
          wind: String(f.wind ?? 12),
          advisory: f.advisory || "Standard field conditions.",
          advisoryType: f.advisoryType || "good",
        }));
        if (mapped.length > 0) setWeatherDays(mapped);
      }
    } catch (e) {
      console.warn("Offline weather:", e);
    }
  };

  /* ── Listen for global location updates ──────────────────────── */
  useEffect(() => {
    const handleLocationEvent = (e: any) => {
      const detail = e.detail;
      if (detail && detail.county) {
        fetchWeatherForLocation(detail.county, detail.latitude, detail.longitude);
      }
    };

    window.addEventListener("agrigenius:location-updated", handleLocationEvent);
    return () => window.removeEventListener("agrigenius:location-updated", handleLocationEvent);
  }, []);

  /* ── Fetch real data ─────────────────────────────────────────── */
  useEffect(() => {
    let alive = true;

    async function loadWeather() {
      await fetchWeatherForLocation(farmerCounty, user?.latitude, user?.longitude);
    }

    async function loadPrices() {
      try {
        const res = await api.marketPrices.getTicker();
        if (res?.ticker && Array.isArray(res.ticker) && alive) {
          const mapped = res.ticker.map((t: any) => ({
            crop: t.crop,
            unit: t.unit,
            price: Number(t.price),
            change: t.change,
            trend: t.trend,
            market: t.market,
            high: Number(t.high),
            low: Number(t.low),
          }));
          if (mapped.length > 0) setCommodityPrices(mapped);
        }
      } catch (e) {
        console.warn("Offline prices:", e);
      }
    }

    async function loadListings() {
      try {
        let localListings: any[] = [];
        try {
          const stored = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
          if (Array.isArray(stored)) localListings = stored;
        } catch (e) {}

        const res = await api.listings.getAll();
        let combined = [...localListings];
        if (res?.listings && Array.isArray(res.listings)) {
          combined = [...combined, ...res.listings];
        }

        if (combined.length > 0 && alive) {
          const mapped = combined.slice(0, 3).map((l: any) => {
            const crop = l.crop_type || l.crop || "Maize";
            return {
              id: l.id,
              crop,
              variety: l.variety || "",
              quantity: Number(l.quantity) || 50,
              unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
              price: Number(l.asking_price_per_unit) || Number(l.price) || 3500,
              county: l.county || "Trans Nzoia",
              farmer: l.farmer_name || l.farmer || "Local Farmer",
              verified: Boolean(l.farmer_verified ?? l.verified ?? true),
              image: l.image_url || l.image || getCropFallbackImage(crop),
            };
          });
          setListings(mapped);
        }
      } catch (e) {
        console.warn("Offline listings:", e);
      }
    }

    async function loadScans() {
      if (token) {
        try {
          const res = await api.scans.history(token);
          if (res?.scans && Array.isArray(res.scans) && alive && res.scans.length > 0) {
            setRecentScans(res.scans.slice(0, 2));
            return;
          }
        } catch (e) {
          console.warn("Scans history api error:", e);
        }
      }
      try {
        const local = JSON.parse(localStorage.getItem("farmers_scan_history") || "[]");
        if (Array.isArray(local) && local.length > 0 && alive) {
          setRecentScans(local.slice(0, 2));
        }
      } catch (e) {}
    }

    async function loadAll() {
      await Promise.allSettled([
        loadWeather(),
        loadPrices(),
        loadListings(),
        loadScans(),
      ]);
      if (alive) {
        setIsLoadingData(false);
      }
    }

    loadAll();

    return () => { alive = false; };
  }, [farmerCounty, token]);

  const today = weatherDays[0];

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* ────────────────────────── 1. UNIVERSAL TOP APP NAVBAR ────────────────────────── */}
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />

      {/* ────────────────────────── 2. GREETING SUB-BAR (DOUBLE NAVBAR) ────────────────────────── */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
        <div className="max-w-lg mx-auto px-5 py-2.5 flex items-center justify-between gap-3">
          <Link href="/profile" className="flex items-center gap-3 active:scale-95 transition-transform group min-w-0">
            <UserAvatar name={farmerName} size="sm" />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-base select-none shrink-0" title={getTimeGreeting().text}>
                  {getTimeGreeting().icon}
                </span>
                <p className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-tight group-hover:text-emerald-700 transition-colors truncate">
                  {getTimeGreeting().text}, <span className="text-[#14532d] dark:text-emerald-400 font-extrabold">{firstName}</span>
                </p>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-400 dark:text-slate-500 font-medium">{getFormattedDate()}</p>
            </div>
          </Link>

          {/* Refined Interactive Location Badge */}
          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            title="Tap to change farm location or refresh live GPS"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-slate-800/90 hover:bg-emerald-50 dark:hover:bg-slate-700/80 border border-slate-200/90 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 shrink-0 shadow-2xs group active:scale-95 transition-all cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="truncate max-w-[120px] sm:max-w-[155px] font-bold text-[11px]">{exactLocation}</span>
            <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold ml-0.5">▾</span>
          </button>
        </div>
      </div>

      <main className="max-w-lg mx-auto px-5 space-y-5 pb-4">
        {isLoadingData ? (
          <HomeSkeleton />
        ) : (
          <>
            {/* ────────────────── PROFILE COMPLETION BANNER ──────────────── */}
        {user && !user.county && (
          <Link
            href="/onboarding"
            className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 active:scale-[0.99] transition-transform"
          >
            <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center text-white text-sm font-bold shrink-0">!</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-amber-900">Complete your farm profile</p>
              <p className="text-[11px] text-amber-700">Set your location and crops to unlock all features</p>
            </div>
            <svg className="w-4 h-4 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </Link>
        )}

        {/* ────────────────────── WEATHER CARD ────────────────────────── */}
        <section className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">Today&apos;s Weather</h2>
            <button
              type="button"
              onClick={() => setLocationModalOpen(true)}
              title="Click to change location or refresh GPS"
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-bold active:scale-95 transition-all group cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{exactLocation}</span>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium ml-0.5">Change ↻</span>
            </button>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-5xl leading-none">{getWeatherIcon(today.condition)}</span>
            <div>
              <p className="text-4xl font-extrabold text-slate-900 tracking-tighter">{today.temp}°</p>
              <p className="text-sm text-slate-500 font-medium">{today.condition}</p>
            </div>
          </div>

          {/* Quick stats row */}
          <div className="flex items-center gap-4 mb-4 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" /></svg>
              Low {today.minTemp}°
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
              Rain {today.rain} mm
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              Wind {today.wind} km/h
            </span>
          </div>

          {/* Advisory tip */}
          <div className={`flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium leading-snug ${
            today.advisoryType === "alert"
              ? "bg-red-50 text-red-800 border border-red-100"
              : today.advisoryType === "warning"
              ? "bg-amber-50 text-amber-800 border border-amber-100"
              : "bg-forest-50 text-forest-800 border border-forest-100"
          }`}>
            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l.548.547A3.374 3.374 0 0114.667 21H9.333a3.374 3.374 0 01-2.376-5.753l.548-.547z" /></svg>
            <span>{today.advisory}</span>
          </div>

          {/* 3-day mini forecast */}
          <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
            {weatherDays.map((w, i) => (
              <div key={i} className={`flex-1 text-center py-2 rounded-xl transition-colors ${i === 0 ? "bg-forest-50" : ""}`}>
                <p className="text-[10px] font-bold text-slate-400 uppercase">{w.day.slice(0, 3)}</p>
                <p className="text-lg my-0.5">{getWeatherIcon(w.condition)}</p>
                <p className="text-xs font-bold text-slate-700">{w.temp}°</p>
              </div>
            ))}
          </div>
        </section>

        {/* ────────────────────── QUICK ACTIONS ────────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900">
              {language === "en" ? "Quick Actions" : "Vitendo vya Haraka"}
            </h2>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {ACTIONS.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md active:scale-[0.97] transition-all text-center"
              >
                <div className={`w-12 h-12 rounded-2xl ${a.bg} flex items-center justify-center`}>
                  {a.icon}
                </div>
                <span className={`text-[11px] font-bold ${a.color} leading-tight`}>{a.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ────────────────── MARKET PRICES TICKER ────────────────────── */}
        <section className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <h2 className="text-sm font-bold text-slate-900">
                {language === "en" ? "Market Prices" : "Bei za Soko"}
              </h2>
            </div>
            <Link href="/marketplace" className="text-[11px] font-semibold text-forest-800">
              {language === "en" ? "See all" : "Tazama yote"}
            </Link>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
            {commodityPrices.map((item, idx) => {
              const up = item.trend === "up";
              const down = item.trend === "down";
              return (
                <div
                  key={idx}
                  className="min-w-[170px] p-3.5 rounded-2xl bg-slate-50 border border-slate-100 shrink-0"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-slate-800 line-clamp-1">{item.crop}</span>
                    <span className={`text-[11px] font-bold font-mono px-1.5 py-0.5 rounded-md ${
                      up ? "bg-emerald-50 text-emerald-700" : down ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500"
                    }`}>
                      {item.change}
                    </span>
                  </div>
                  <p className="text-base font-extrabold text-slate-900">
                    KES {item.price.toLocaleString()}
                    <span className="text-[10px] text-slate-400 font-normal ml-0.5">/{item.unit}</span>
                  </p>
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                    <span>L: {item.low.toLocaleString()}</span>
                    <span>H: {item.high.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ────────────────── MY FARM & SOIL INTELLIGENCE HUB ─────────────── */}
        <section id="my-farm" className="scroll-mt-20 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-md font-mono border border-emerald-500/20">
                KALRO / KSS Soil Intelligence
              </span>
              <button
                type="button"
                onClick={() => setLocationModalOpen(true)}
                title="Click to change farm location"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 dark:text-slate-300 bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800/80 dark:hover:bg-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200/80 dark:border-slate-700/80 active:scale-95 transition-all group cursor-pointer"
              >
                <svg className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{exactLocation}</span>
                <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium ml-0.5">Change</span>
              </button>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-1.5 font-display tracking-tight">
              {language === "en" ? "My Farm Soil & Agronomy Hub" : "Kituo cha Udongo wa Shamba Langu"}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {language === "en" ? `Precision agronomic profile for ${exactLocation}` : `Uchambuzi wa udongo wa ${exactLocation}`}
            </p>
          </div>

          {/* Pedological Classification Banner */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-bold text-forest-800 dark:text-emerald-400 uppercase font-mono block">
              Pedological Soil Type
            </span>
            <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{soilInfo.soilType}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">{soilInfo.drainage}</p>
          </div>

          {/* 4 Soil Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-mono block">Reaction pH</span>
              <span className="text-sm font-extrabold text-forest-900 dark:text-emerald-300 mt-0.5 block">
                {soilInfo.phRange.split(" ")[0]}
              </span>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium">Optimal acidity</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-mono block">Organic Matter</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 block">
                {soilInfo.organicMatter.split(" ")[0]}
              </span>
              <span className="text-[10px] text-forest-700 dark:text-emerald-400 font-medium">Active humus</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-mono block">Drainage Class</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 block truncate">
                Well-Drained
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Low waterlogging</span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-mono block">Fertilizer Need</span>
              <span className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 block truncate">
                Basal + CAN
              </span>
              <span className="text-[10px] text-amber-700 dark:text-amber-400 font-medium">Split dose</span>
            </div>
          </div>

          {/* Fertility Guidance Advice */}
          <div className="p-3 rounded-2xl bg-forest-50/60 dark:bg-emerald-950/30 border border-forest-100/80 dark:border-emerald-800/40 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="text-forest-900 dark:text-emerald-300 block font-semibold mb-0.5">Recommended Field Management:</strong>
            {soilInfo.fertilityGuidance}
          </div>

          {/* User's Registered Crops from Onboarding */}
          {user?.crops_grown && user.crops_grown.length > 0 && (
            <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 font-mono">
                  My Registered Crops ({user.crops_grown.length})
                </span>
                <Link href="/onboarding" className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                  Edit Crops
                </Link>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {user.crops_grown.map((cropName: string) => (
                  <span
                    key={cropName}
                    className="inline-flex items-center gap-1.5 text-xs font-bold bg-white dark:bg-slate-800 text-emerald-900 dark:text-emerald-200 px-3 py-1.5 rounded-xl border border-emerald-300/80 dark:border-emerald-700 shadow-2xs"
                  >
                    <span>🌾</span>
                    <span>{cropName}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Suitable Regional Crops */}
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-2">
              Highest Yielding Regional Crops
            </span>
            <div className="flex flex-wrap gap-1.5">
              {soilInfo.suitableCrops.map((c: string) => (
                <span
                  key={c}
                  className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-2.5 py-1 rounded-lg border border-slate-200/60 dark:border-slate-700"
                >
                  🌱 {c}
                </span>
              ))}
            </div>
          </div>

          {/* Prominent Ask AI Agronomist CTA Banner Button at bottom */}
          <Link
            href="/assistant?q=What are the best fertilizer and soil management practices for my farm?"
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-[#052e16] via-[#14532d] to-emerald-700 hover:brightness-110 text-white shadow-md shadow-emerald-950/20 transition-all active:scale-[0.98] group mt-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-xl shrink-0">
                🌱
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black tracking-wider uppercase text-emerald-300 font-mono">
                  {language === "en" ? "AI AGRONOMIST ADVISORY" : "USHAURI WA DAKTARI WA SHAMBA"}
                </p>
                <p className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                  {language === "en" ? "Ask AI Agronomist About Your Soil" : "Muulize Daktari AI kuhusu Udongo Wako"}
                </p>
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform shrink-0 font-black">
              →
            </div>
          </Link>
        </section>

        {/* ────────────────── FEATURED LISTINGS (3 MAX) ──────────────── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900">
              {language === "en" ? "Available Harvests" : "Mazao Yanayopatikana"}
            </h2>
            <Link href="/marketplace" className="text-[11px] font-semibold text-forest-800">
              {language === "en" ? "See all" : "Tazama yote"}
            </Link>
          </div>

          <div className="space-y-3">
            {listings.slice(0, 3).map((item) => (
              <Link
                key={item.id}
                href={`/marketplace/${item.id}`}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md active:scale-[0.99] transition-all"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 relative flex items-center justify-center font-bold text-slate-400">
                  <img
                    src={item.image || getCropFallbackImage(item.crop)}
                    alt={item.crop}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const fallback = getCropFallbackImage(item.crop);
                      if (e.currentTarget.src !== fallback) {
                        e.currentTarget.src = fallback;
                      }
                    }}
                  />
                  <span className="text-xs uppercase tracking-wider">{item.crop.slice(0, 2)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 text-sm truncate">{item.crop}</h3>
                    {item.verified && (
                      <svg className="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 truncate">{item.variety ? `${item.variety} · ` : ""}{item.county}</p>
                  <p className="text-xs font-bold text-forest-800 mt-0.5">
                    KES {item.price.toLocaleString()}<span className="text-slate-400 font-normal">/{item.unit}</span>
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-slate-600">{item.quantity}</p>
                  <p className="text-[10px] text-slate-400">{item.unit}s</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ────────────────── RECENT SCANS PREVIEW ────────────────────── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900">
              {language === "en" ? "Recent Diagnoses" : "Uchunguzi wa Hivi Karibuni"}
            </h2>
            <Link href="/scan/history" className="text-[11px] font-semibold text-forest-800">
              {language === "en" ? "View all" : "Tazama yote"}
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentScans.length > 0 ? (
              recentScans.map((scan) => {
                const confPercent = Math.round((scan.confidence_score || scan.confidence || 0.9) * 100);
                const isHigh = confPercent >= 90;
                return (
                  <Link
                    key={scan.id}
                    href={`/scan/result?id=${scan.id}&crop=${encodeURIComponent(scan.crop_type || scan.crop || "crop")}`}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md active:scale-[0.99] transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100 relative flex items-center justify-center font-bold text-slate-400">
                      {scan.image_url ? (
                        <img
                          src={scan.image_url}
                          alt={scan.diagnosis || "Scan"}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : null}
                      <span className="text-xs uppercase">🔬</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-xs text-slate-900 truncate">
                          {scan.diagnosis || scan.disease_name || "Leaf Diagnosis"}
                        </h3>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                            isHigh ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {confPercent}% Match
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                        {scan.crop_type || "Crop"} · {scan.created_at ? new Date(scan.created_at).toLocaleDateString("en-KE", { month: "short", day: "numeric" }) : "Today"}
                      </p>
                    </div>
                    <svg className="w-4 h-4 text-slate-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                );
              })
            ) : (
              <Link
                href="/scan"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white border border-dashed border-slate-300 hover:border-forest-600 active:scale-[0.99] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center shrink-0">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                    <circle cx="12" cy="12" r="3.5" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-xs text-slate-900 group-hover:text-forest-800 transition-colors">
                    {language === "en" ? "Diagnose a Crop" : "Chunguza Zao"}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {language === "en" ? "Scan leaves with AI for instant disease detection" : "Piga picha jani kwa AI kupata utambuzi wa papo hapo"}
                  </p>
                </div>
                <span className="text-xs font-bold text-forest-800 shrink-0">
                  {language === "en" ? "Scan Now →" : "Anza →"}
                </span>
              </Link>
            )}
          </div>
        </section>
          </>
        )}
      </main>

      {/* ────────────────── LOCATION SWITCHER MODAL ────────────────── */}
      <LocationSelectorModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        onLocationSelected={(loc) => {
          fetchWeatherForLocation(loc.county, loc.latitude, loc.longitude);
        }}
      />
    </div>
  );
}
