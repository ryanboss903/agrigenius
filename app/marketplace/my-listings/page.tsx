"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";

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
  createdAt: string;
  image: string;
}

export default function MyListingsPage() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [listings, setListings] = useState<MyListing[]>([
    {
      id: "my-1",
      cropType: "Maize",
      variety: "H614D Highland White",
      quantity: 120,
      unit: "90kg bag",
      pricePerUnit: 3800,
      status: "active",
      views: 142,
      inquiries: 9,
      createdAt: "2026-10-01",
      image: "/assets/barn_maize.png",
    },
    {
      id: "my-2",
      cropType: "Beans",
      variety: "Rosecoco (Nyayo)",
      quantity: 35,
      unit: "90kg bag",
      pricePerUnit: 7500,
      status: "sold",
      views: 98,
      inquiries: 14,
      createdAt: "2026-09-15",
      image: "/assets/crop_beans.png",
    },
  ]);

  useEffect(() => {
    let isMounted = true;
    async function loadMyListings() {
      if (!token) return;
      try {
        setLoading(true);
        const res = await api.listings.getMyListings(token);
        if (res && res.listings && isMounted) {
          const mapped: MyListing[] = res.listings.map((l: any) => ({
            id: l.id,
            cropType: l.crop_type,
            variety: l.variety || "",
            quantity: Number(l.quantity) || 0,
            unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
            pricePerUnit: Number(l.asking_price_per_unit) || 0,
            status: l.status || "active",
            views: 45,
            inquiries: 6,
            createdAt: l.created_at ? new Date(l.created_at).toISOString().split("T")[0] : "2026-10-14",
            image: l.image_url || "/assets/barn_maize.png",
          }));

          // Merge client-created local listings
          try {
            const local = JSON.parse(localStorage.getItem("farmers_local_listings") || "[]");
            const localMapped: MyListing[] = local.map((l: any) => ({
              id: l.id,
              cropType: l.crop_type,
              variety: l.variety || "",
              quantity: Number(l.quantity) || 0,
              unit: l.unit === "bag_90kg" ? "90kg bag" : l.unit,
              pricePerUnit: Number(l.asking_price_per_unit) || 0,
              status: l.status || "active",
              views: 18,
              inquiries: 3,
              createdAt: l.created_at ? new Date(l.created_at).toISOString().split("T")[0] : "2026-10-14",
              image: l.image_url || "/assets/barn_maize.png",
            }));
            const combined = [...localMapped, ...mapped];
            if (combined.length > 0) {
              setListings(combined);
            }
          } catch {
            if (mapped.length > 0) setListings(mapped);
          }
        }
      } catch (err) {
        console.warn("Could not load user listings:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadMyListings();
    return () => {
      isMounted = false;
    };
  }, [token]);

  const markAsSold = async (id: string) => {
    setListings(
      listings.map((l) => (l.id === id ? { ...l, status: "sold" } : l))
    );
    if (token && !id.startsWith("local-") && !id.startsWith("my-")) {
      try {
        await api.listings.updateStatus(id, "sold", token);
      } catch (err) {
        console.error("Failed to update status on server:", err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32 pt-3">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="My Harvest Listings"
          subtitle="Manage active crops, track inquiries, and update availability"
          showBack={true}
          rightAction={
            <Link
              href="/marketplace/create"
              className="bg-forest-800 hover:bg-forest-900 text-white font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Add Produce</span>
            </Link>
          }
        />

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-3 my-5">
          <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs">
            <span className="text-[11px] text-slate-400 font-bold block uppercase tracking-wider">
              Active Crops
            </span>
            <span className="text-xl sm:text-2xl font-black text-slate-900 mt-1 block">
              {listings.filter((l) => l.status === "active").length}
            </span>
          </div>

          <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs">
            <span className="text-[11px] text-slate-400 font-bold block uppercase tracking-wider">
              Buyer Calls
            </span>
            <span className="text-xl sm:text-2xl font-black text-forest-800 mt-1 block">
              {listings.reduce((acc, curr) => acc + curr.inquiries, 0)}
            </span>
          </div>

          <div className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-2xs">
            <span className="text-[11px] text-slate-400 font-bold block uppercase tracking-wider">
              Closed Sales
            </span>
            <span className="text-xl sm:text-2xl font-black text-emerald-700 mt-1 block">
              {listings.filter((l) => l.status === "sold").length}
            </span>
          </div>
        </div>

        {/* Listings List */}
        <div className="space-y-3.5">
          {listings.map((l) => (
            <div
              key={l.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="relative w-18 h-18 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100 flex items-center justify-center font-bold text-slate-400">
                  <img
                    src={l.image}
                    alt={l.cropType}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <span className="text-xs uppercase">{l.cropType.slice(0, 2)}</span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 truncate">{l.cropType}</h3>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        l.status === "active"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {l.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{l.variety}</p>
                  <p className="text-xs font-bold text-forest-900 mt-1">
                    KES {l.pricePerUnit.toLocaleString()} /{l.unit} · {l.quantity} {l.unit}s
                  </p>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1.5 font-medium">
                    <span>{l.views} views</span>
                    <span>·</span>
                    <span className="text-forest-800 font-bold">{l.inquiries} inquiries</span>
                    <span>·</span>
                    <span>Listed {l.createdAt}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                {l.status === "active" ? (
                  <button
                    onClick={() => markAsSold(l.id)}
                    className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-2 rounded-xl transition-colors active:scale-95"
                  >
                    Mark Sold
                  </button>
                ) : (
                  <span className="text-xs text-emerald-700 font-bold px-3 py-1 bg-emerald-50 rounded-xl">
                    Sold Out
                  </span>
                )}
                <Link
                  href={`/marketplace/${l.id}`}
                  className="text-xs bg-forest-50 hover:bg-forest-100 text-forest-900 font-bold px-3 py-2 rounded-xl transition-colors active:scale-95"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
