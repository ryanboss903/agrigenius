"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { normalizeKenyaPhone, extractKenyaLocalDigits } from "@/lib/utils/phone";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const fullPhoneNumber = normalizeKenyaPhone(phone);
    if (!fullPhoneNumber || fullPhoneNumber.length < 12) {
      setError("Please enter a valid 9-digit Kenya mobile number.");
      setLoading(false);
      return;
    }

    try {
      await login(fullPhoneNumber, password);
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-white flex flex-col justify-between px-6 pt-12 pb-8">
      <div>
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-10">
          <div className="w-9 h-9 rounded-xl bg-forest-800 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 20h10" />
              <path d="M10 20c5.5-2.5.8-6.4 3-10" />
              <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
              <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
            </svg>
          </div>
          <span className="text-lg font-bold text-slate-900">AgriGenius</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
          Welcome back
        </h1>
        <p className="text-slate-500 text-sm mb-8">
          Sign in with your phone number to continue.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Phone Number (Kenya)
            </label>
            <div className="flex rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden focus-within:border-forest-800 focus-within:ring-1 focus-within:ring-forest-800 transition-colors">
              <div className="px-3.5 py-3.5 bg-slate-100/80 border-r border-slate-200 text-slate-700 font-semibold text-sm flex items-center gap-1.5 select-none shrink-0">
                <span>🇰🇪</span>
                <span className="font-mono text-xs text-slate-900 font-bold">+254</span>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  const cleaned = extractKenyaLocalDigits(e.target.value);
                  setPhone(cleaned);
                }}
                placeholder="712 345 678"
                className="w-full bg-transparent px-4 py-3.5 text-base font-medium text-slate-900 focus:outline-none"
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1 pl-1">
              Enter Safaricom, Airtel, or Telkom number
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-base font-medium text-slate-900 focus:outline-none focus:border-forest-800 focus:ring-1 focus:ring-forest-800 transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium px-1">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !phone || !password}
            className="w-full bg-forest-800 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 hover:bg-forest-900 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>

      <div className="text-center text-xs text-slate-500 pt-4">
        Don&apos;t have an account?{" "}
        <button
          onClick={() => router.push("/signup")}
          className="font-bold text-forest-800 hover:underline"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
