"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { normalizeKenyaPhone, extractKenyaLocalDigits } from "@/lib/utils/phone";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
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

    if (!password) {
      setError("Please enter your password.");
      setLoading(false);
      return;
    }

    try {
      await login(fullPhoneNumber, password);
    } catch (err: any) {
      setError(err.message || "Login failed. Please check credentials or network.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-slate-900 flex flex-col justify-between relative overflow-hidden">
      {/* Top Photographic Header inspired by Playora */}
      <div className="relative w-full h-56 sm:h-64 overflow-hidden">
        <img
          src="/assets/agrigenius_header.jpg"
          alt="AgriGenius Farm Canopy"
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

        {/* Brand Wordmark in Header */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/20 shadow-xl mb-1">
              <span className="text-emerald-400 text-sm">🌱</span>
              <span className="text-white font-extrabold text-sm tracking-wide">AgriGenius</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Card Sheet with generous rounded top */}
      <div className="flex-1 -mt-8 relative z-20 bg-white rounded-t-[32px] px-6 sm:px-8 pt-8 pb-10 flex flex-col justify-between shadow-2xl">
        <div className="max-w-sm mx-auto w-full">
          {/* Header titles */}
          <div className="text-center mb-8">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Welcome Back!
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1.5 leading-relaxed">
              Log in to access your crop diagnoses, live market commodity prices, and direct trades.
            </p>
          </div>

          {/* Error Banner if any */}
          {error && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200/80 rounded-2xl flex items-start gap-3 text-red-700 text-xs animate-shake">
              <svg className="w-4 h-4 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <div className="flex-1 font-medium">{error}</div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Phone Number Field */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 pl-1">
                Phone Number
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

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5 pl-1 pr-1">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => alert("Password reset via SMS OTP is available for registered Kenyan phone numbers.")}
                  className="text-[11px] font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              <div className="relative flex items-center rounded-2xl bg-slate-100/90 border border-transparent focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent px-4 py-3.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none pr-10"
                  autoComplete="current-password"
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

            {/* Primary Login Button (Full Rounded Pill in Deep Olive/Forest Green) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#24523B] hover:bg-[#1B3F2D] active:scale-[0.98] text-white py-4 rounded-full font-extrabold text-[15px] shadow-lg shadow-emerald-950/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Log In</span>
                )}
              </button>
            </div>
          </form>

          {/* Social or Secondary Options */}
          <div className="mt-8 pt-6 border-t border-slate-100 space-y-3">
            <button
              type="button"
              onClick={() => {
                setPhone("712345678");
                setPassword("demo1234");
              }}
              className="w-full py-3 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>⚡ Use Demo Farmer Account</span>
            </button>
          </div>
        </div>

        {/* Bottom Switcher */}
        <div className="text-center pt-6 max-w-sm mx-auto w-full">
          <p className="text-xs text-slate-500 font-medium">
            Don&apos;t have an account yet?{" "}
            <Link href="/signup" className="font-extrabold text-[#24523B] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
