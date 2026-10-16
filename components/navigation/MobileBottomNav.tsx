"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { language } = useThemeLanguage();

  const isHomeActive = pathname === "/home" || pathname === "/";
  const isMarketActive = pathname.startsWith("/marketplace");
  const isScanActive = pathname.startsWith("/scan");
  const isAssistantActive = pathname.startsWith("/assistant");
  const isProfileActive = pathname.startsWith("/profile");

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-2.5 inset-x-3.5 z-50 select-none md:hidden pointer-events-none"
    >
      <div className="pointer-events-auto max-w-[430px] mx-auto bg-white/92 dark:bg-slate-900/92 backdrop-blur-2xl border border-slate-200/80 dark:border-slate-800/80 rounded-[28px] shadow-[0_10px_32px_-4px_rgba(0,0,0,0.14)] dark:shadow-[0_12px_36px_-6px_rgba(0,0,0,0.7)] px-2 py-1.5 flex items-center justify-between">
        
        {/* 1. HOME */}
        <Link
          href="/home"
          className="flex-1 flex flex-col items-center justify-center py-1 group active:scale-95 transition-transform"
          title={language === "en" ? "Home" : "Nyumbani"}
        >
          <div
            className={`relative p-1.5 rounded-2xl transition-all duration-200 ${
              isHomeActive ? "bg-emerald-50 dark:bg-emerald-950/60" : ""
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isHomeActive ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={isHomeActive ? "1.6" : "2"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-colors ${
                isHomeActive
                  ? "text-[#14532d] dark:text-emerald-400"
                  : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600"
              }`}
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            {isHomeActive && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#14532d] dark:bg-emerald-400 animate-pulse" />
            )}
          </div>
          <span
            className={`text-[10px] mt-0.5 leading-tight tracking-tight ${
              isHomeActive
                ? "font-extrabold text-[#14532d] dark:text-emerald-400"
                : "font-semibold text-slate-400 dark:text-slate-500"
            }`}
          >
            {language === "en" ? "Home" : "Nyumbani"}
          </span>
        </Link>

        {/* 2. MARKETPLACE */}
        <Link
          href="/marketplace"
          className="flex-1 flex flex-col items-center justify-center py-1 group active:scale-95 transition-transform"
          title={language === "en" ? "Marketplace" : "Soko"}
        >
          <div
            className={`p-1.5 rounded-2xl transition-all duration-200 ${
              isMarketActive ? "bg-emerald-50 dark:bg-emerald-950/60" : ""
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isMarketActive ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={isMarketActive ? "1.6" : "2"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-colors ${
                isMarketActive
                  ? "text-[#14532d] dark:text-emerald-400"
                  : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600"
              }`}
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <span
            className={`text-[10px] mt-0.5 leading-tight tracking-tight ${
              isMarketActive
                ? "font-extrabold text-[#14532d] dark:text-emerald-400"
                : "font-semibold text-slate-400 dark:text-slate-500"
            }`}
          >
            {language === "en" ? "Market" : "Soko"}
          </span>
        </Link>

        {/* 3. SCAN — Center Elevated Floating Action Button */}
        <Link
          href="/scan"
          className="flex flex-col items-center -mt-6 px-1 group active:scale-95 transition-transform"
          title={language === "en" ? "AI Crop Scanner" : "Pima Mazao"}
        >
          <div
            className={`w-[54px] h-[54px] rounded-full flex items-center justify-center transition-all duration-200 ring-[3px] ring-white dark:ring-slate-900 shadow-md ${
              isScanActive
                ? "bg-[#14532d] text-white scale-105 shadow-emerald-950/30 ring-emerald-500/30"
                : "bg-[#14532d] hover:bg-[#0f4023] text-white shadow-emerald-950/20"
            }`}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" fill="currentColor" fillOpacity={isScanActive ? "0.35" : "0.15"} />
            </svg>
          </div>
          <span
            className={`text-[9px] mt-1 leading-tight tracking-wider font-extrabold ${
              isScanActive ? "text-[#14532d] dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {language === "en" ? "SCAN" : "PIMA"}
          </span>
        </Link>

        {/* 4. AI ASSISTANT */}
        <Link
          href="/assistant"
          className="flex-1 flex flex-col items-center justify-center py-1 group active:scale-95 transition-transform"
          title={language === "en" ? "AI Assistant" : "Msaidizi AI"}
        >
          <div
            className={`p-1.5 rounded-2xl transition-all duration-200 ${
              isAssistantActive ? "bg-emerald-50 dark:bg-emerald-950/60" : ""
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isAssistantActive ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={isAssistantActive ? "1.6" : "2"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-colors ${
                isAssistantActive
                  ? "text-[#14532d] dark:text-emerald-400"
                  : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600"
              }`}
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M8 10h.01M12 10h.01M16 10h.01" />
            </svg>
          </div>
          <span
            className={`text-[10px] mt-0.5 leading-tight tracking-tight ${
              isAssistantActive
                ? "font-extrabold text-[#14532d] dark:text-emerald-400"
                : "font-semibold text-slate-400 dark:text-slate-500"
            }`}
          >
            {language === "en" ? "AI Chat" : "Msaidizi"}
          </span>
        </Link>

        {/* 5. PROFILE */}
        <Link
          href="/profile"
          className="flex-1 flex flex-col items-center justify-center py-1 group active:scale-95 transition-transform"
          title={language === "en" ? "Profile" : "Wasifu"}
        >
          <div
            className={`p-1.5 rounded-2xl transition-all duration-200 ${
              isProfileActive ? "bg-emerald-50 dark:bg-emerald-950/60" : ""
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill={isProfileActive ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={isProfileActive ? "1.6" : "2"}
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`transition-colors ${
                isProfileActive
                  ? "text-[#14532d] dark:text-emerald-400"
                  : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600"
              }`}
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <span
            className={`text-[10px] mt-0.5 leading-tight tracking-tight ${
              isProfileActive
                ? "font-extrabold text-[#14532d] dark:text-emerald-400"
                : "font-semibold text-slate-400 dark:text-slate-500"
            }`}
          >
            {language === "en" ? "Profile" : "Wasifu"}
          </span>
        </Link>
      </div>
    </nav>
  );
}
