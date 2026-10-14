"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader";
import { useAuth } from "@/lib/auth/AuthContext";
import { api } from "@/lib/api/client";
import { KENYA_COUNTIES } from "@/lib/data/crops";

export default function EditProfilePage() {
  const router = useRouter();
  const { user, token, updateUser } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || "");
  const [county, setCounty] = useState(user?.county || "");
  const [subcounty, setSubcounty] = useState(user?.subcounty || "");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSaving(true);
    setError(null);
    try {
      // PUT to real Postgres via /api/users/me
      const res = await api.users.updateMe(
        {
          full_name: fullName,
          county,
          subcounty,
        },
        token
      );
      // Sync AuthContext with real DB-returned user
      updateUser(res.user);
      setSuccess(true);
      setTimeout(() => {
        router.push("/profile");
      }, 1200);
    } catch (err: any) {
      setError(err.message || "Failed to save. Please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand-50 pb-28 pt-4">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <PageHeader
          title="Edit Profile"
          subtitle="Update your contact info, farm location, and county"
          showBack={true}
        />

        <div className="bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-2xs mt-6">
          {success ? (
            <div className="text-center py-8 space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl">
                ✓
              </div>
              <h3 className="text-base font-bold text-gray-900">Profile Updated & Saved to Database!</h3>
              <p className="text-xs text-gray-500">Redirecting to profile...</p>
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Samuel Kipchoge"
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={user?.phone_number || ""}
                  disabled
                  className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-100 text-gray-400 font-mono cursor-not-allowed"
                />
                <p className="text-[10px] text-gray-400 mt-1">Phone number cannot be changed. Contact support if needed.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    County
                  </label>
                  <select
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                  >
                    <option value="">Select County</option>
                    {KENYA_COUNTIES.map((c) => (
                      <option key={c} value={c}>
                        {c} County
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Sub-County
                  </label>
                  <input
                    type="text"
                    value={subcounty}
                    onChange={(e) => setSubcounty(e.target.value)}
                    placeholder="e.g. Cherangany, Njoro..."
                    className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-600 font-medium">{error}</p>
              )}

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => router.push("/profile")}
                  className="text-xs text-gray-600 hover:text-gray-900 font-medium px-4 py-2.5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="bg-forest-800 hover:bg-forest-900 disabled:opacity-60 text-white font-medium text-xs px-6 py-2.5 rounded-xl shadow-sm transition-all"
                >
                  {saving ? "Saving to Database..." : "Save Profile"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
