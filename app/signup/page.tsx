"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { normalizeKenyaPhone, extractKenyaLocalDigits } from "@/lib/utils/phone";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fullPhoneNumber = normalizeKenyaPhone(phone);
    if (!fullPhoneNumber || fullPhoneNumber.length < 12) {
      setError("Please enter a valid 9-digit Kenya mobile number (e.g. 712 345 678).");
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      setLoading(false);
      return;
    }

    try {
      await signup({
        phone_number: fullPhoneNumber,
        password,
        full_name: fullName.trim() || undefined,
        role,
      });
    } catch (err: any) {
      setError(err.message || "Signup failed. Please try again or check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-slate-900 flex flex-col justify-between relative overflow-hidden">
      {/* Top Photographic Header */}
      <div className="relative w-full h-48 sm:h-56 overflow-hidden">
        <img
          src="/assets/agrigenius_header.jpg"
          alt="AgriGenius Kenyan Farmland"
          className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />

        {/* Back navigation button */}
        <button
          onClick={() => router.push("/splash")}
          className="absolute top-10 left-5 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-black/60 transition-all z-20"
          title="Back to Welcome"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Brand badge */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 shadow-xl">
            <span className="text-emerald-400 text-sm">🌱</span>
            <span className="text-white font-extrabold text-sm tracking-wide">AgriGenius</span>
          </div>
        </div>
      </div>

      {/* Main Card Sheet with generous rounded top */}
      <div className="flex-1 -mt-8 relative z-20 bg-white rounded-t-[32px] px-6 sm:px-8 pt-7 pb-10 flex flex-col justify-between shadow-2xl">
        <div className="max-w-sm mx-auto w-full">
          {/* Header titles */}
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Create an Account
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">
              Join Kenya&apos;s digital farm network for instant AI crop care and market access.
            </p>
          </div>

          {/* Role Segmented Controller */}
          <div className="mb-5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2 pl-1">
              I want to register as
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setRole("farmer")}
                className={`py-3 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                  role === "farmer"
                    ? "bg-[#24523B] text-white shadow-md shadow-emerald-950/20"
                    : "text-slate-600 hover:text-slate-900 bg-transparent"
                }`}
              >
                <span>🌾 Farmer / Producer</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("buyer")}
                className={`py-3 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                  role === "buyer"
                    ? "bg-[#24523B] text-white shadow-md shadow-emerald-950/20"
                    : "text-slate-600 hover:text-slate-900 bg-transparent"
                }`}
              >
                <span>🏢 Wholesale Buyer</span>
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3.5 bg-red-50 border border-red-200/80 rounded-2xl flex items-start gap-3 text-red-700 text-xs animate-shake">
              <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div className="flex-1 font-medium">{error}</div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 pl-1">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Samuel Kipchumba"
                className="w-full bg-slate-100/90 border border-transparent focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 rounded-2xl px-4 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
                autoComplete="name"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 pl-1">
                Phone Number (Kenya)
              </label>
              <div className="flex rounded-2xl bg-slate-100/90 border border-transparent focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all overflow-hidden">
                <div className="px-3.5 py-3.5 bg-slate-200/60 text-slate-700 font-bold text-xs flex items-center gap-1.5 select-none shrink-0 border-r border-slate-200">
                  <span>🇰🇪</span>
                  <span className="font-mono text-slate-900">+254</span>
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(extractKenyaLocalDigits(e.target.value))}
                  placeholder="712 345 678"
                  className="w-full bg-transparent px-4 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 pl-1">
                Password (min 6 characters)
              </label>
              <div className="relative flex items-center rounded-2xl bg-slate-100/90 border border-transparent focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent px-4 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none pr-10"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-slate-400 hover:text-slate-600 p-1"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#24523B] hover:bg-[#1B3F2D] active:scale-[0.98] text-white py-4 rounded-full font-extrabold text-[15px] shadow-lg shadow-emerald-950/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <span>Create Account</span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Switcher */}
        <div className="text-center pt-5 max-w-sm mx-auto w-full">
          <p className="text-xs text-slate-500 font-medium">
            Already registered?{" "}
            <Link href="/login" className="font-extrabold text-[#24523B] hover:underline">
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
