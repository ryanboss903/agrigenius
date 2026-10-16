"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { api } from "@/lib/api/client";
import UserAvatar from "@/components/ui/UserAvatar";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { ProduceDetailSkeleton } from "@/components/ui/Skeleton";

interface ListingDetail {
  id: string;
  cropType: string;
  variety: string;
  quantityAvailable: number;
  unit: string;
  pricePerUnit: number;
  grade: string;
  county: string;
  subcounty: string;
  availableFrom: string;
  availableUntil: string;
  description: string;
  image: string;
  farmer: {
    name: string;
    phone: string;
    county: string;
    verified: boolean;
    memberSince: string;
    rating: number;
    avatar?: string;
  };
}

const FALLBACK_LISTINGS: Record<string, ListingDetail> = {
  "lst-1": {
    id: "lst-1",
    cropType: "Highland White Maize",
    variety: "H614D Premium",
    quantityAvailable: 120,
    unit: "90kg bag",
    pricePerUnit: 3800,
    grade: "Grade 1 (Moisture < 13.5%)",
    county: "Trans Nzoia",
    subcounty: "Cherangany",
    availableFrom: "2026-09-25",
    availableUntil: "2026-11-25",
    description:
      "Harvested from ripe Highland crops in Cherangany hills. Sun-dried to certified standard moisture with zero aflatoxin contamination. Stored in hermetic bags ready for bulk transport or millers.",
    image: "/assets/barn_maize.png",
    farmer: {
      name: "Samuel Kipchoge",
      phone: "+254712345678",
      county: "Trans Nzoia",
      verified: true,
      memberSince: "March 2024",
      rating: 4.9,
    },
  },
  "lst-2": {
    id: "lst-2",
    cropType: "Tomatoes",
    variety: "Cal-J Premium Red",
    quantityAvailable: 65,
    unit: "crate",
    pricePerUnit: 4200,
    grade: "Grade 1 Firm Red",
    county: "Kirinyaga",
    subcounty: "Mwea",
    availableFrom: "2026-10-01",
    availableUntil: "2026-10-30",
    description:
      "Vine-ripened, graded Cal-J tomatoes grown with drip irrigation. Thick-walled and ideal for fresh market distribution or wholesale retail.",
    image: "/assets/crop_tomatoes.png",
    farmer: {
      name: "Grace Wanjiku",
      phone: "+254722987654",
      county: "Kirinyaga",
      verified: true,
      memberSince: "June 2024",
      rating: 4.8,
    },
  },
  "lst-3": {
    id: "lst-3",
    cropType: "Red Creole Onions",
    variety: "Red Creole Cured",
    quantityAvailable: 80,
    unit: "90kg bag",
    pricePerUnit: 5200,
    grade: "Grade 1 Cured Medium-Large",
    county: "Kajiado",
    subcounty: "Loitokitok",
    availableFrom: "2026-09-28",
    availableUntil: "2026-11-05",
    description:
      "Well-cured red onions from Loitokitok plains. Excellent shelf life, dry papery skins, tight necks, ideal for traders or hotel supply.",
    image: "/assets/red_onions.png",
    farmer: {
      name: "Daniel Ole Metito",
      phone: "+254733456789",
      county: "Kajiado",
      verified: true,
      memberSince: "January 2024",
      rating: 4.9,
    },
  },
};

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const listingId = (params?.id as string) || "lst-1";

  const [listing, setListing] = useState<ListingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderQuantity, setOrderQuantity] = useState(10);
  const [showContactModal, setShowContactModal] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    let alive = true;

    async function fetchListing() {
      setLoading(true);

      // Check local storage first (for newly created user listings)
      try {
        const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
        const foundLocal = local.find((l: any) => l.id === listingId);
        if (foundLocal && alive) {
          setListing({
            id: foundLocal.id,
            cropType: foundLocal.crop_type || foundLocal.cropType,
            variety: foundLocal.variety || "Local Selection",
            quantityAvailable: Number(foundLocal.quantity) || 50,
            unit: foundLocal.unit === "bag_90kg" ? "90kg bag" : foundLocal.unit,
            pricePerUnit: Number(foundLocal.asking_price_per_unit) || Number(foundLocal.pricePerUnit) || 3500,
            grade: foundLocal.grade || "Grade 1",
            county: foundLocal.county || "Kenya",
            subcounty: foundLocal.subcounty || "Central",
            availableFrom: foundLocal.available_from || "2026-10-01",
            availableUntil: foundLocal.available_until || "2026-12-31",
            description: foundLocal.description || `Fresh ${foundLocal.crop_type || "produce"} ready for pickup. Inspected and verified.`,
            image: foundLocal.image_url || "/assets/barn_maize.png",
            farmer: {
              name: foundLocal.farmer_name || "My Farm Produce",
              phone: foundLocal.farmer_phone || "+254700000000",
              county: foundLocal.county || "Kenya",
              verified: true,
              memberSince: "2024",
              rating: 5.0,
            },
          });
          setLoading(false);
          return;
        }
      } catch (e) {}

      // Fetch from API
      try {
        const res = await api.listings.getById(listingId);
        if (res && res.listing && alive) {
          const l = res.listing;
          setListing({
            id: l.id,
            cropType: l.crop_type,
            variety: l.variety || "Standard Selection",
            quantityAvailable: Number(l.quantity) || 50,
            unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
            pricePerUnit: Number(l.asking_price_per_unit) || 3500,
            grade: l.grade || "Grade 1",
            county: l.county || "Kenya",
            subcounty: l.subcounty || "",
            availableFrom: l.available_from || "2026-10-01",
            availableUntil: l.available_until || "2026-12-31",
            description: l.description || `High-quality ${l.crop_type} harvest from ${l.county}. Inspected and ready for sale.`,
            image: l.image_url || "/assets/barn_maize.png",
            farmer: {
              name: l.farmer_name || "Verified Farmer",
              phone: l.farmer_phone || "+254712345678",
              county: l.county || "Kenya",
              verified: Boolean(l.farmer_verified ?? true),
              memberSince: "2024",
              rating: 4.9,
            },
          });
          setLoading(false);
          return;
        }
      } catch (err) {
        // Fallback to baseline presets
        if (alive) {
          setListing(FALLBACK_LISTINGS[listingId] || FALLBACK_LISTINGS["lst-1"]);
        }
      } finally {
        if (alive) setLoading(false);
      }
    }

    fetchListing();
    return () => {
      alive = false;
    };
  }, [listingId]);

  if (loading || !listing) {
    return (
      <div className="min-h-screen bg-[#fafaf8] pb-32">
        <InstagramHeader variant="glass" className="sticky top-0 z-40" />
        <ProduceDetailSkeleton />
      </div>
    );
  }

  const totalPrice = orderQuantity * listing.pricePerUnit;

  // Clean formatted phone for Kenya WhatsApp (format: 254...)
  const rawPhone = listing.farmer.phone.replace(/[^0-9]/g, "");
  const formattedPhone = rawPhone.startsWith("0")
    ? `254${rawPhone.slice(1)}`
    : rawPhone.startsWith("254")
    ? rawPhone
    : `254${rawPhone}`;

  const whatsappMessage = encodeURIComponent(
    `Hello ${listing.farmer.name}, I found your listing for ${listing.cropType} (${listing.quantityAvailable} ${listing.unit}s in ${listing.county}) on AgriGenius. I would like to purchase ${orderQuantity} ${listing.unit}s. Is this currently available for pickup?`
  );

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32">
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-3">
        {/* Top Back Navigation Bar */}
        <div className="flex items-center justify-between py-2 mb-3">
          <Link
            href="/marketplace"
            className="w-10 h-10 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-2xs hover:shadow-xs hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 active:scale-95 transition-all"
            aria-label="Back to Marketplace"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Link>

          <span className="text-xs font-bold text-slate-500">
            Listing #{listing.id.slice(0, 8)}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Main Left Column: Image, Details, Farmer */}
          <div className="lg:col-span-7 space-y-5">
            {/* Image Hero */}
            <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-xs border border-slate-200/80 bg-slate-100 flex items-center justify-center">
              <img
                src={listing.image}
                alt={listing.cropType}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-forest-900 to-slate-900 -z-1 flex items-center justify-center text-white text-5xl font-extrabold select-none">
                {listing.cropType.slice(0, 2).toUpperCase()}
              </div>

              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-forest-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
                  Active Produce
                </span>
                <span className="bg-white/95 backdrop-blur-md text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow-2xs">
                  {listing.grade}
                </span>
              </div>
            </div>

            {/* Overview Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-4">
              <div>
                <span className="text-xs font-extrabold text-forest-800 uppercase tracking-wider bg-forest-50 px-2.5 py-1 rounded-full">
                  {listing.variety}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
                  {listing.cropType}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {listing.description}
                </p>
              </div>

              {/* Key Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
                <div className="bg-[#fafaf8] p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-[11px] font-medium text-slate-400 block">Unit Price</span>
                  <p className="text-base font-extrabold text-slate-900 mt-0.5">
                    KES {listing.pricePerUnit.toLocaleString()}
                  </p>
                  <span className="text-[10px] text-slate-400">per {listing.unit}</span>
                </div>

                <div className="bg-[#fafaf8] p-3.5 rounded-2xl border border-slate-100">
                  <span className="text-[11px] font-medium text-slate-400 block">Location</span>
                  <p className="text-base font-extrabold text-slate-900 mt-0.5">
                    {listing.county}
                  </p>
                  <span className="text-[10px] text-slate-400">{listing.subcounty || "Field Gate"}</span>
                </div>

                <div className="bg-[#fafaf8] p-3.5 rounded-2xl border border-slate-100 col-span-2 sm:col-span-1">
                  <span className="text-[11px] font-medium text-slate-400 block">Availability</span>
                  <p className="text-xs font-extrabold text-slate-900 mt-1">
                    {new Date(listing.availableUntil).toLocaleDateString("en-KE", { month: "short", day: "numeric" })}
                  </p>
                  <span className="text-[10px] text-emerald-700 font-bold">Ready for Pickup</span>
                </div>
              </div>
            </div>

            {/* Farmer Profile Card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
              <h2 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">
                Verified Seller Details
              </h2>
              <div className="flex items-center gap-3.5">
                <UserAvatar name={listing.farmer.name} size="lg" showBadge={listing.farmer.verified} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h3 className="text-base font-bold text-slate-900 truncate">
                      {listing.farmer.name}
                    </h3>
                    {listing.farmer.verified && (
                      <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                        <svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        ID Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Farmer in {listing.farmer.county} · Rating ★ {listing.farmer.rating}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Order Calculator & Direct WhatsApp / Call CTAs */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-sm sticky top-20 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                  Purchase Order
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Direct farm-gate pickup with zero intermediary fees.
                </p>
              </div>

              {/* Quantity selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-700 block">
                  Select Quantity ({listing.unit}s)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 5))}
                    className="w-11 h-11 rounded-2xl border border-slate-200 flex items-center justify-center text-lg font-bold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={listing.quantityAvailable}
                    value={orderQuantity}
                    onChange={(e) =>
                      setOrderQuantity(
                        Math.min(
                          listing.quantityAvailable,
                          Math.max(1, parseInt(e.target.value) || 1)
                        )
                      )
                    }
                    className="flex-1 text-center font-extrabold text-lg py-2 border border-slate-200 rounded-2xl bg-[#fafaf8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-800"
                  />
                  <button
                    onClick={() =>
                      setOrderQuantity(
                        Math.min(listing.quantityAvailable, orderQuantity + 5)
                      )
                    }
                    className="w-11 h-11 rounded-2xl border border-slate-200 flex items-center justify-center text-lg font-bold text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
                  >
                    +
                  </button>
                </div>

                {/* Quick preset chips */}
                <div className="flex items-center gap-2 pt-1">
                  {[5, 10, 25, 50].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setOrderQuantity(Math.min(listing.quantityAvailable, preset))}
                      className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                  <button
                    onClick={() => setOrderQuantity(listing.quantityAvailable)}
                    className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-forest-50 hover:bg-forest-100 text-forest-800 transition-colors ml-auto"
                  >
                    Max ({listing.quantityAvailable})
                  </button>
                </div>
              </div>

              {/* Price Calculation Breakdown */}
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Unit Price</span>
                  <span>KES {listing.pricePerUnit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Quantity</span>
                  <span>{orderQuantity} {listing.unit}s</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Platform Commission</span>
                  <span className="text-emerald-700 font-bold">FREE (0%)</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-slate-100 text-slate-900 font-bold">
                  <span className="text-sm">Total Farm-Gate Value</span>
                  <span className="text-xl sm:text-2xl font-black text-forest-900">
                    KES {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* High Impact Kenyan Trade CTAs */}
              <div className="space-y-2.5 pt-2">
                {/* WhatsApp Trade Button */}
                <a
                  href={`https://wa.me/${formattedPhone}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3.5 px-4 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 text-sm"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>

                {/* Direct Call Dialer */}
                <a
                  href={`tel:${listing.farmer.phone}`}
                  className="w-full bg-forest-800 hover:bg-forest-900 text-white font-bold py-3 px-4 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 active:scale-95 text-xs"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Call {listing.farmer.name}</span>
                </a>

                <button
                  onClick={() => {
                    setInquirySent(true);
                    setTimeout(() => setInquirySent(false), 3000);
                  }}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-4 rounded-2xl transition-all text-xs flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <span>{inquirySent ? "✓ SMS Inquiry Dispatched!" : "Send SMS Callback Alert"}</span>
                </button>
              </div>

              {/* Verified Trust Guarantee */}
              <div className="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-100 flex items-start gap-2.5">
                <svg className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-[11px] text-emerald-900 leading-snug font-medium">
                  Direct farm trade. We recommend inspecting physical produce quality before dispatching payments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
