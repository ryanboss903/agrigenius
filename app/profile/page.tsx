"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { ProfileSkeleton } from "@/components/ui/Skeleton";
import { useAuth } from "@/lib/auth/AuthContext";
import UserAvatar from "@/components/ui/UserAvatar";
import LocationPill from "@/components/ui/LocationPill";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const farmerName = user?.full_name || "Farmer";
  const farmerPhone = user?.phone_number || "+254 7XX XXX XXX";
  const farmerCounty = user?.county || "Kenya";
  const verified = Boolean(
    user?.verified ||
    (typeof window !== "undefined" && localStorage.getItem("farmers_user_verified") === "true")
  );

  const handleLogout = () => {
    logout();
    router.push("/splash");
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-32">
      <InstagramHeader variant="glass" className="sticky top-0 z-40" />
      {!mounted ? (
        <ProfileSkeleton />
      ) : (
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-3">
        <PageHeader
          title="Account & Farm Profile"
          subtitle="Manage your personal details, credentials, and verification status"
          showBack={true}
        />

        <div className="space-y-6 mt-6">
          {/* Main User Card */}
          <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-4">
              <UserAvatar name={farmerName} size="lg" showBadge={verified} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 truncate font-display">
                    {farmerName}
                  </h2>
                  {verified ? (
                    <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <svg className="w-3.5 h-3.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  ) : (
                    <Link
                      href="/profile/verify"
                      className="text-xs bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full font-medium border border-amber-200"
                    >
                      Get Verified
                    </Link>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5 font-mono">{farmerPhone}</p>
                <div className="mt-2">
                  <LocationPill compact />
                </div>
              </div>

              <Link
                href="/profile/edit"
                className="text-xs text-forest-800 hover:text-forest-950 font-medium p-2 rounded-xl bg-forest-50 hover:bg-forest-100 transition-colors shrink-0"
              >
                Edit
              </Link>
            </div>

            {/* Farm Stats Summary */}
            <div className="grid grid-cols-3 gap-3 pt-6 mt-6 border-t border-gray-100 text-center">
              <div className="p-3 bg-sand-50/70 rounded-2xl">
                <span className="text-[11px] text-gray-500 block">Location</span>
                <span className="text-xs font-bold text-gray-900 mt-0.5 block truncate">{farmerCounty}</span>
              </div>
              <div className="p-3 bg-sand-50/70 rounded-2xl">
                <span className="text-[11px] text-gray-500 block">Crops</span>
                <span className="text-xs font-bold text-forest-900 mt-0.5 block">
                  {user?.crops_grown?.length ? `${user.crops_grown.length} types` : "None set"}
                </span>
              </div>
              <div className="p-3 bg-sand-50/70 rounded-2xl">
                <span className="text-[11px] text-gray-500 block">Role</span>
                <span className="text-xs font-bold text-emerald-700 mt-0.5 block capitalize">{user?.role || "farmer"}</span>
              </div>
            </div>
          </div>

          {/* Quick Menu Settings */}
          <div className="bg-white rounded-3xl border border-gray-200/80 divide-y divide-gray-100 overflow-hidden shadow-2xs">
            <Link
              href="/profile/verify"
              className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Farmer ID Verification</span>
                  <span className="text-[11px] text-gray-500">Upgrade to verified status for priority buyer matching</span>
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/marketplace/my-listings"
              className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Manage My Harvest Listings</span>
                  <span className="text-[11px] text-gray-500">Edit quantities, asking prices, or mark as sold</span>
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/report"
              className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-900 block">Safety, Fraud & Disputes</span>
                  <span className="text-[11px] text-gray-500">Report suspicious buyers, fraudulent payments, or bad produce</span>
                </div>
              </div>
              <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Logout button */}
          <div className="pt-2">
            <button
              onClick={handleLogout}
              className="w-full bg-red-50 hover:bg-red-100 text-red-700 font-medium py-3 rounded-2xl transition-all text-xs flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Sign Out of AgriGenius</span>
            </button>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
