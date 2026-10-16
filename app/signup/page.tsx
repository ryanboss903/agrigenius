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
    <div className="min-h-dvh bg-[#fafaf8] dark:bg-slate-950 flex flex-col justify-between select-none transition-colors duration-200">
      {/* Top Navbar: Consistent with Dashboard & Login */}
      <InstagramHeader variant="glass" />

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          {/* Header titles */}
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-emerald-700 dark:text-emerald-400 font-mono block mb-1">
              Farm Beyond Your Limits
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight font-display">
              {language === "en" ? "Create Account" : "Fungua Akaunti"}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1 leading-relaxed">
              {language === "en"
                ? "Join thousands of Kenyan farmers and buyers trading smarter."
                : "Jiunge na maelfu ya wakulima na wanunuzi kote nchini Kenya."}
            </p>
          </div>

          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-2.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-5">
            <button
              type="button"
              onClick={() => setRole("farmer")}
              className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                role === "farmer"
                  ? "bg-white dark:bg-slate-700 text-[#14532d] dark:text-emerald-300 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span>🌱</span>
              <span>{language === "en" ? "I am a Farmer" : "Mimi ni Mkulima"}</span>
            </button>
            <button
              type="button"
              onClick={() => setRole("buyer")}
              className={`py-2.5 px-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1.5 ${
                role === "buyer"
                  ? "bg-white dark:bg-slate-700 text-[#14532d] dark:text-emerald-300 shadow-xs"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <span>🏪</span>
              <span>{language === "en" ? "I am a Buyer" : "Mimi ni Mnunuzi"}</span>
            </button>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="mb-5 p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200/80 dark:border-red-900/60 rounded-2xl flex items-start gap-3 text-red-700 dark:text-red-300 text-xs">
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
            {/* Full Name Field */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 pl-1">
                {language === "en" ? "Full Name" : "Jina Kamili"}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Samuel Kipchoge"
                className="w-full rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 px-4 py-3.5 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#14532d] focus:ring-2 focus:ring-emerald-500/20 transition-all"
                autoComplete="name"
                required
              />
            </div>

            {/* Phone Number Field */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 pl-1">
                {language === "en" ? "Phone Number (M-Pesa)" : "Nambari ya Simu"}
              </label>
              <div className="flex rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 focus-within:border-[#14532d] focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all overflow-hidden">
                <div className="px-3.5 py-3.5 bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 select-none shrink-0 border-r border-slate-200 dark:border-slate-700">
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

            {/* Password Field */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5 pl-1">
                {language === "en" ? "Create Password" : "Tengeneza Nenosiri"}
              </label>
              <div className="relative rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 focus-within:border-[#14532d] focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all overflow-hidden">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full bg-transparent px-4 py-3.5 pr-12 text-sm font-semibold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 transition-colors"
                  aria-label="Toggle password visibility"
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
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#14532d] hover:bg-[#0f4023] disabled:opacity-60 text-white font-bold py-4 rounded-2xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>{language === "en" ? "Creating Account..." : "Inafungua..."}</span>
                </>
              ) : (
                <span>{language === "en" ? "Create Free Account" : "Fungua Akaunti ya Bure"}</span>
              )}
            </button>
          </form>

          {/* Link to Login */}
          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-5">
            {language === "en" ? "Already have an account?" : "Una akaunti tayari?"}{" "}
            <Link
              href="/login"
              className="font-bold text-[#14532d] dark:text-emerald-400 hover:underline ml-1"
            >
              {language === "en" ? "Sign In" : "Ingia"}
            </Link>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-400 font-mono">
        AgriGenius Kenya • Farm Beyond Your Limits
      </footer>
    </div>
  );
}
