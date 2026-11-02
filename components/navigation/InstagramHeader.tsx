"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";
import UserAvatar from "@/components/ui/UserAvatar";
import LocationPill from "@/components/ui/LocationPill";

interface InstagramHeaderProps {
  variant?: "hero" | "glass" | "solid";
  className?: string;
  showLocation?: boolean;
}

export default function InstagramHeader({
  variant = "glass",
  className = "",
  showLocation = false,
}: InstagramHeaderProps) {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme, language, toggleLanguage, t } = useThemeLanguage();

  const isHero = variant === "hero";

  const containerBg = isHero
    ? "bg-transparent border-transparent"
    : variant === "glass"
    ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/70 dark:border-slate-800/80 shadow-xs"
    : "bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xs";

  const brandTextColor = isHero
    ? "text-white"
    : "text-slate-900 dark:text-white";

  const buttonBg = isHero
    ? "bg-black/35 hover:bg-black/55 text-white border-white/20"
    : "bg-slate-100/80 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200/80 dark:border-slate-700/80";

  return (
    <header
      className={`w-full transition-colors duration-200 select-none ${containerBg} ${className}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Left: Instagram-Inspired AgriGenius Brand Wordmark */}
        <Link
          href={isAuthenticated ? "/home" : "/splash"}
          className="flex items-center gap-2.5 group shrink-0 active:scale-95 transition-transform"
        >
          {/* Unified AgriGenius Leaf Glyph */}
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#14532d] flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22v-9" />
              <path d="M12 13C12 7.5 7.5 7 7 7c0 5.5 5 6 5 6z" />
              <path d="M12 10c0-4.5 4.5-5 5-5 0 4.5-5 5-5 5z" />
            </svg>
          </div>

          <div className="flex items-center gap-1.5">
            <span
              className={`font-black tracking-tight text-lg sm:text-xl font-display ${brandTextColor}`}
            >
              AgriGenius
            </span>
          </div>
        </Link>

        {/* Center: Location Pill (when enabled) */}
        {showLocation && (
          <div className="hidden sm:flex items-center">
            <LocationPill compact={true} />
          </div>
        )}

        {/* Right Section: Language Toggle, Dark Mode Toggle & Profile Icon */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* 1. Sleek Segmented Language Switcher (EN / SW) */}
          <div
            className={`h-8 sm:h-9 p-0.5 rounded-full border flex items-center transition-all ${
              isHero
                ? "bg-black/35 border-white/20"
                : "bg-slate-100/90 dark:bg-slate-800/90 border-slate-200/90 dark:border-slate-700/80"
            }`}
            title="Switch Language / Badili Lugha"
          >
            <button
              type="button"
              onClick={() => language !== "en" && toggleLanguage()}
              className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-black transition-all ${
                language === "en"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs"
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => language !== "sw" && toggleLanguage()}
              className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-black transition-all ${
                language === "sw"
                  ? "bg-[#14532d] text-white shadow-2xs"
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              SW
            </button>
          </div>

          {/* 2. Dark / Light Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            type="button"
            className={`w-9 h-9 rounded-xl border transition-all flex items-center justify-center active:scale-95 ${buttonBg}`}
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            aria-label="Toggle Dark Mode"
          >
            {theme === "dark" ? (
              // Sun icon for dark mode
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-amber-400 hover:rotate-45 transition-transform"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              // Moon icon for light mode
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-700 dark:text-slate-200 hover:-rotate-12 transition-transform"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* 3. Notification Icon (when authenticated) */}
          {isAuthenticated && (
            <Link
              href="/notifications"
              className={`w-9 h-9 rounded-full border transition-all flex items-center justify-center relative active:scale-95 ${buttonBg}`}
              title="Notifications"
              aria-label="Notifications"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-1 ring-white dark:ring-slate-900" />
            </Link>
          )}

          {/* 4. Instagram-Style Profile Icon / Avatar */}
          {isAuthenticated ? (
            <Link
              href="/profile"
              className="flex items-center gap-2 pl-0.5 rounded-full active:scale-95 transition-transform"
              title="View Profile"
            >
              <div className="ring-2 ring-emerald-500/40 rounded-full p-0.5">
                <UserAvatar
                  name={user?.full_name || "Farmer"}
                  size="sm"
                  showBadge={user?.verified}
                />
              </div>
            </Link>
          ) : (
            <Link
              href="/login"
              className={`h-9 px-3.5 rounded-full border text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95 ${
                isHero
                  ? "bg-white text-slate-900 hover:bg-slate-100 border-transparent shadow-md"
                  : "bg-forest-800 hover:bg-forest-900 text-white border-transparent shadow-sm"
              }`}
              title="Sign In"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span>{t("signIn")}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
