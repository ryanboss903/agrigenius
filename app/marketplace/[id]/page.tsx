"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import UserAvatar from "@/components/ui/UserAvatar";

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const listingId = params?.id as string;

  const [orderQuantity, setOrderQuantity] = useState(10);
  const [showContactModal, setShowContactModal] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  // Mock data for listing
  const listing = {
    id: listingId || "lst-1",
    cropType: "Maize",
    variety: "H614D Highland White",
    quantityAvailable: 120,
    unit: "90kg bag",
    pricePerUnit: 3800,
    grade: "Grade 1 (Moisture < 13.5%)",
    county: "Trans Nzoia",
    subcounty: "Cherangany",
    availableFrom: "2026-09-25",
    availableUntil: "2026-10-25",
    description:
      "Harvested from ripe Highland crops in Cherangany hills. Sun-dried to certified standard moisture with zero aflatoxin contamination. Stored in hermetic bags ready for bulk transport or millers.",
    image: "/assets/barn_maize.png",
    farmer: {
      name: "Samuel Kipchoge",
      phone: "+254 712 345 678",
      county: "Trans Nzoia",
      verified: true,
      memberSince: "March 2024",
      rating: 4.9,
      totalSales: "480 Bags",
      avatar: "/assets/profile_samuel.png",
    },
  };

  const totalPrice = orderQuantity * listing.pricePerUnit;

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-4">
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-forest-800 hover:text-forest-950 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Produce Market</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Left Column: Image, Details, Farmer */}
          <div className="lg:col-span-7 space-y-6">
            {/* Image Hero */}
            <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden shadow-sm border border-gray-200">
              <Image
                src={listing.image}
                alt={listing.cropType}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-forest-800 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
                  Active Listing
                </span>
                <span className="bg-white/90 backdrop-blur-md text-forest-900 text-xs font-medium px-3 py-1 rounded-full">
                  {listing.grade}
                </span>
              </div>
            </div>

            {/* Overview */}
            <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs space-y-4">
              <div>
                <span className="text-xs font-semibold text-forest-700 uppercase tracking-wider">
                  {listing.variety}
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1 font-display">
                  {listing.cropType} — {listing.quantityAvailable} {listing.unit}s Available
                </h1>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                  {listing.description}
                </p>
              </div>

              {/* Key Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                <div className="bg-sand-50/70 p-3 rounded-xl">
                  <span className="text-[11px] text-gray-500 block">Unit Price</span>
                  <span className="text-base font-bold text-gray-900">
                    KES {listing.pricePerUnit.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-gray-400"> per {listing.unit}</span>
                </div>
                <div className="bg-sand-50/70 p-3 rounded-xl">
                  <span className="text-[11px] text-gray-500 block">Location</span>
                  <span className="text-base font-bold text-gray-900">
                    {listing.county}
                  </span>
                  <span className="text-[10px] text-gray-400"> {listing.subcounty}</span>
                </div>
                <div className="bg-sand-50/70 p-3 rounded-xl col-span-2 sm:col-span-1">
                  <span className="text-[11px] text-gray-500 block">Pickup Window</span>
                  <span className="text-xs font-bold text-gray-900 block mt-0.5">
                    {new Date(listing.availableFrom).toLocaleDateString("en-KE", { month: "short", day: "numeric" })} – {new Date(listing.availableUntil).toLocaleDateString("en-KE", { month: "short", day: "numeric" })}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-medium">Ready now</span>
                </div>
              </div>
            </div>

            {/* Farmer Profile Card */}
            <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs">
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                Verified Seller Profile
              </h2>
              <div className="flex items-center gap-4">
                <UserAvatar name={listing.farmer.name} size="lg" showBadge={listing.farmer.verified} />
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-base font-bold text-gray-900">
                      {listing.farmer.name}
                    </h3>
                    {listing.farmer.verified && (
                      <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
                        <svg className="w-3 h-3 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        ID Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Farmer in {listing.farmer.county} · Joined {listing.farmer.memberSince} · ★ {listing.farmer.rating} rating
                  </p>
                </div>
              </div>

              {/* Geographic PostGIS Note */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-forest-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <span>PostGIS Geolocation Verified</span>
                </span>
                <Link
                  href="/report"
                  className="text-gray-400 hover:text-red-600 transition-colors text-[11px]"
                >
                  Report listing
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Order Calculator & Direct CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-sm sticky top-24">
              <h2 className="text-base font-bold text-gray-900 font-display">
                Place Purchase Order
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Zero commission on direct farm-gate pickups.
              </p>

              {/* Quantity selector */}
              <div className="mt-5 space-y-3">
                <label className="text-xs font-semibold text-gray-700 block">
                  Select Quantity ({listing.unit}s)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 5))}
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-lg font-bold text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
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
                    className="flex-1 text-center font-bold text-lg py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-700"
                  />
                  <button
                    onClick={() =>
                      setOrderQuantity(
                        Math.min(listing.quantityAvailable, orderQuantity + 5)
                      )
                    }
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center text-lg font-bold text-gray-700 hover:bg-gray-100 active:scale-95 transition-all"
                  >
                    +
                  </button>
                </div>
                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>Min: 1 {listing.unit}</span>
                  <span>Max Available: {listing.quantityAvailable} {listing.unit}s</span>
                </div>
              </div>

              {/* Price Calculation Breakdown */}
              <div className="mt-6 pt-4 border-t border-gray-100 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600 text-xs">
                  <span>Unit Price</span>
                  <span>KES {listing.pricePerUnit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600 text-xs">
                  <span>Quantity</span>
                  <span>{orderQuantity} {listing.unit}s</span>
                </div>
                <div className="flex justify-between text-gray-600 text-xs">
                  <span>Platform Fee</span>
                  <span className="text-emerald-700 font-medium">FREE (0%)</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-gray-100 text-gray-900 font-bold">
                  <span className="text-sm">Total Farm-gate Value</span>
                  <span className="text-xl text-forest-900">
                    KES {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={() => setShowContactModal(true)}
                  className="w-full bg-forest-800 hover:bg-forest-900 text-white font-medium py-3 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Connect with Farmer</span>
                </button>

                <button
                  onClick={() => {
                    setInquirySent(true);
                    setTimeout(() => setInquirySent(false), 3000);
                  }}
                  className="w-full bg-sand-100 hover:bg-sand-200 text-forest-950 font-medium py-2.5 px-4 rounded-xl transition-all text-xs flex items-center justify-center gap-1.5"
                >
                  <svg className="w-4 h-4 text-forest-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>{inquirySent ? "✓ Inquiry Sent via SMS!" : "Send SMS Inquiry"}</span>
                </button>
              </div>

              {/* Security guarantee */}
              <div className="mt-4 p-3 bg-forest-50/60 rounded-xl border border-forest-100 flex items-start gap-2.5">
                <svg className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-[11px] text-forest-900 leading-tight">
                  Farmer ID and farm location verified via PostGIS spatial boundary check. Inspect produce before payment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal: Direct Contact / Call */}
        {showContactModal && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-gray-100 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900">Direct Farmer Contact</h3>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  ✕
                </button>
              </div>

              <div className="p-4 bg-forest-50 rounded-2xl text-center space-y-2">
                <p className="text-xs text-forest-700 font-medium">Samuel Kipchoge</p>
                <p className="text-xl font-mono font-bold text-forest-950">
                  +254 712 345 678
                </p>
                <p className="text-[11px] text-gray-500">Trans Nzoia, Cherangany</p>
              </div>

              <div className="space-y-2">
                <a
                  href="tel:+254712345678"
                  className="w-full bg-forest-800 hover:bg-forest-900 text-white font-medium py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Dial Phone Now</span>
                </a>
                <button
                  onClick={() => setShowContactModal(false)}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-xl text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
