"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { normalizeKenyaPhone, extractKenyaLocalDigits } from "@/lib/utils/phone";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const { t, language } = useThemeLanguage();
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
      setError(
        language === "en"
          ? "Please enter a valid 9-digit Kenya mobile number (e.g. 712 345 678)."
          : "Tafadhali weka nambari halali ya simu ya Kenya (mfano 712 345 678)."
      );
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError(
        language === "en"
          ? "Password must be at least 6 characters long."
          : "Nenosiri lazima liwe na angalau herufi 6."
      );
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
    <div className="min-h-dvh bg-slate-950 flex flex-col justify-between relative overflow-hidden transition-colors duration-200">
      {/* Top Photographic Header */}
      <div className="relative w-full h-44 sm:h-52 overflow-hidden">
        <img
          src="/assets/agrigenius_header.jpg"
          alt="AgriGenius Kenyan Farmland"
          className="w-full h-full object-cover object-center filter brightness-[0.78] contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/85" />

        {/* Top Instagram-Style Navbar */}
        <div className="absolute top-0 left-0 right-0 z-20 pt-1 sm:pt-2">
          <InstagramHeader variant="hero" />
        </div>
      </div>

      {/* Main Card Sheet with generous rounded top */}
      <div className="flex-1 -mt-8 relative z-20 bg-white dark:bg-slate-900 rounded-t-[32px] px-6 sm:px-8 pt-7 pb-10 flex flex-col justify-between shadow-2xl border-t border-slate-100 dark:border-slate-800 transition-colors duration-200">
        <div className="max-w-sm mx-auto w-full">
          {/* Header titles */}
          <div className="text-center mb-6">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight font-display">
              {language === "en" ? "Create an Account" : "Fungua Akaunti"}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
              {language === "en"
                ? "Join Kenya's digital farm network for instant AI crop care and market access."
                : "Jiunge na mtandao wa kilimo wa Kenya kwa matibabu ya AI ya mazao na masoko ya moja kwa moja."}
            </p>
          </div>

          {/* Role Segmented Controller */}
          <div className="mb-5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 pl-1">
              {language === "en" ? "I want to register as" : "Ninajiandikisha kama"}
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setRole("farmer")}
                className={`py-3 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                  role === "farmer"
                    ? "bg-[#134e36] dark:bg-emerald-600 text-white shadow-md"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-transparent"
                }`}
              >
                <span>🌾 {language === "en" ? "Farmer" : "Mkulima"}</span>
              </button>
              <button
                type="button"
                onClick={() => setRole("buyer")}
                className={`py-3 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                  role === "buyer"
                    ? "bg-[#134e36] dark:bg-emerald-600 text-white shadow-md"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-transparent"
                }`}
              >
                <span>🏢 {language === "en" ? "Buyer / Miller" : "Mnunuzi"}</span>
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 rounded-2xl flex items-start gap-3 text-red-700 dark:text-red-300 text-xs">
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
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 pl-1">
                {language === "en" ? "Full Name" : "Jina Kamili"}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Samuel Kipchumba"
                className="w-full bg-slate-100/90 dark:bg-slate-800/90 border border-transparent focus:border-emerald-600 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-emerald-500/20 rounded-2xl px-4 py-3.5 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none transition-all"
                autoComplete="name"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 pl-1">
                {language === "en" ? "Phone Number (Kenya)" : "Nambari ya Simu (Kenya)"}
              </label>
              <div className="flex rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 border border-transparent focus-within:border-emerald-600 focus-within:bg-white dark:focus-within:bg-slate-800 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all overflow-hidden">
                <div className="px-3.5 py-3.5 bg-slate-200/60 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 select-none shrink-0 border-r border-slate-200 dark:border-slate-700">
                  <span>🇰🇪</span>
                  <span className="font-mono text-slate-900 dark:text-white">+254</span>
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(extractKenyaLocalDigits(e.target.value))}
                  placeholder="712 345 678"
                  className="w-full bg-transparent px-4 py-3.5 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5 pl-1">
                {language === "en" ? "Password (min 6 characters)" : "Nenosiri (herufi 6 au zaidi)"}
              </label>
              <div className="relative flex items-center rounded-2xl bg-slate-100/90 dark:bg-slate-800/90 border border-transparent focus-within:border-emerald-600 focus-within:bg-white dark:focus-within:bg-slate-800 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent px-4 py-3.5 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none pr-10"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 p-1"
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
                className="w-full bg-[#134e36] hover:bg-[#0f3e2b] dark:bg-emerald-600 dark:hover:bg-emerald-500 active:scale-[0.98] text-white py-4 rounded-full font-extrabold text-[15px] shadow-lg shadow-emerald-950/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{language === "en" ? "Creating Account..." : "Inafungua Akaunti..."}</span>
                  </>
                ) : (
                  <span>{t("signup")}</span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Switcher */}
        <div className="text-center pt-5 max-w-sm mx-auto w-full">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            {language === "en" ? "Already registered? " : "Tayari unayo akaunti? "}
            <Link href="/login" className="font-extrabold text-emerald-800 dark:text-emerald-400 hover:underline">
              {t("login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
