"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "verifications" | "moderation">("overview");

  const [pendingFarmers, setPendingFarmers] = useState([
    {
      id: "v-1",
      name: "Mutua Kavisi",
      phone: "+254 722 998 112",
      county: "Machakos",
      idNumber: "23891402",
      crops: "Beans, Pigeon Peas",
      date: "Today, 10:15 AM",
    },
    {
      id: "v-2",
      name: "Grace Wanjiku",
      phone: "+254 733 112 445",
      county: "Kirinyaga",
      idNumber: "19842104",
      crops: "Tomatoes, French Beans",
      date: "Yesterday, 3:40 PM",
    },
  ]);

  const approveFarmer = (id: string) => {
    setPendingFarmers(pendingFarmers.filter((f) => f.id !== id));
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="AgriGenius Administration Console"
          subtitle="Platform management, PostGIS spatial health, and identity verification desk"
        />

        {/* Tab switcher */}
        <div className="flex items-center gap-2 mt-6 border-b border-gray-200 pb-2">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "overview"
                ? "bg-forest-900 text-white shadow-2xs"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            System Overview & Metrics
          </button>
          <button
            onClick={() => setActiveTab("verifications")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === "verifications"
                ? "bg-forest-900 text-white shadow-2xs"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>Pending Farmer Verifications</span>
            <span className="bg-amber-400 text-forest-950 px-1.5 py-0.2 rounded-full text-[10px] font-bold">
              {pendingFarmers.length}
            </span>
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6 mt-6">
            {/* System health metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-2xs">
                <span className="text-xs text-gray-500 font-medium block">Total Registered Farmers</span>
                <span className="text-2xl font-bold text-gray-900 mt-1 block">4,280</span>
                <span className="text-[11px] text-emerald-600 mt-0.5 block">+18% this month</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-2xs">
                <span className="text-xs text-gray-500 font-medium block">Active PostGIS Listings</span>
                <span className="text-2xl font-bold text-forest-800 mt-1 block">1,894</span>
                <span className="text-[11px] text-gray-400 mt-0.5 block">Across 42 counties</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-2xs">
                <span className="text-xs text-gray-500 font-medium block">Verified Buyers</span>
                <span className="text-2xl font-bold text-blue-900 mt-1 block">340</span>
                <span className="text-[11px] text-blue-600 mt-0.5 block">Millers & Wholesalers</span>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-2xs">
                <span className="text-xs text-gray-500 font-medium block">Neon Database Status</span>
                <span className="text-base font-bold text-emerald-700 mt-2 block flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  Healthy (PostGIS 3.4)
                </span>
                <span className="text-[10px] text-gray-400 mt-1 block">pg_stat: 0 slow queries</span>
              </div>
            </div>

            {/* Architecture Card */}
            <div className="bg-white rounded-3xl border border-gray-200/80 p-6 shadow-2xs space-y-3">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider font-display">
                PostGIS Spatial Clustering Infrastructure
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Geographic points are stored via Neon Postgres <code className="bg-gray-100 px-1.5 py-0.5 rounded text-forest-800">geography(Point, 4326)</code>. Triggers automatically synchronize <code className="bg-gray-100 px-1.5 py-0.5 rounded text-forest-800">ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)</code> whenever listings or demands are created or updated. Spatial GiST indexes provide sub-10ms nearest neighbor calculations for wholesale pickup radius calculations.
              </p>
            </div>
          </div>
        )}

        {activeTab === "verifications" && (
          <div className="space-y-4 mt-6">
            {pendingFarmers.map((f) => (
              <div
                key={f.id}
                className="bg-white rounded-3xl border border-gray-200/80 p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-gray-900">{f.name}</h3>
                    <span className="text-xs bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full font-semibold">
                      Pending ID Review
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 font-mono">
                    ID: {f.idNumber} · Phone: {f.phone}
                  </p>
                  <p className="text-xs text-forest-800 mt-0.5">
                    📍 {f.county} County · Crops: {f.crops}
                  </p>
                  <span className="text-[10px] text-gray-400 block mt-1">Submitted {f.date}</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => approveFarmer(f.id)}
                    className="flex-1 sm:flex-initial bg-forest-800 hover:bg-forest-900 text-white font-medium text-xs px-4 py-2 rounded-xl transition-all shadow-2xs"
                  >
                    Approve & Issue Badge
                  </button>
                  <button
                    onClick={() => approveFarmer(f.id)}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-xs px-3 py-2 rounded-xl transition-colors"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}

            {pendingFarmers.length === 0 && (
              <div className="text-center py-12 bg-white rounded-3xl border border-gray-200">
                <span className="text-2xl">✓</span>
                <p className="text-xs text-gray-600 mt-2">All farmer verification requests processed!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
