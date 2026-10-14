"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";
import LocationPill from "@/components/ui/LocationPill";
import UserAvatar from "@/components/ui/UserAvatar";

export default function DesktopNav() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme, language, toggleLanguage, t } = useThemeLanguage();

  if (!isAuthenticated) return null;
  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home";
    return pathname.startsWith(href);
  };

  const navLinks = [
    { href: "/home", label: t("navDashboard") },
    { href: "/marketplace", label: t("navMarket") },
    { href: "/scan", label: t("navCropScanner") },
    { href: "/assistant", label: t("navAIAssistant") },
    { href: "/farm", label: t("navMyFarm") },
  ];

  return (
    <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 h-16 items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 shadow-2xs transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Brand & Location */}
        <div className="flex items-center gap-5">
          <Link href="/home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#166534] via-[#134e36] to-[#052e16] flex items-center justify-center text-white shadow-2xs ring-1 ring-emerald-500/30 group-hover:scale-105 transition-transform">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20h10" />
                <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
              </svg>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight font-display">
                AgriGenius
              </span>
              <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold px-1.5 py-0.5 rounded-md border border-emerald-500/20">
                KE
              </span>
            </div>
          </Link>

          <LocationPill />
        </div>

        {/* Center: Navigation Links */}
        <nav className="flex items-center gap-1">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                  active
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 shadow-2xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Language Toggle, Dark Mode Toggle, Notifications & Profile */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            type="button"
            className="h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-1.5 active:scale-95"
            title={`Switch to ${language === "en" ? "Kiswahili" : "English"}`}
          >
            <span>{language === "en" ? "🇰🇪" : "🇬🇧"}</span>
            <span className="font-mono uppercase text-[11px]">{language === "en" ? "SW" : "EN"}</span>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleTheme}
            type="button"
            className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all flex items-center justify-center active:scale-95"
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          >
            {theme === "dark" ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-amber-400">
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
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-slate-700">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Notifications */}
          <Link
            href="/notifications"
            className="relative w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
            aria-label="Notifications"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </Link>

          {/* Profile badge with dynamic initials */}
          <Link
            href="/profile"
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
          >
            <UserAvatar name={user?.full_name || "Farmer"} size="sm" showBadge={user?.verified} />
            <div className="text-left hidden lg:block">
              <span className="text-xs font-bold text-slate-900 dark:text-white block max-w-[120px] truncate leading-tight">
                {user?.full_name || "Farmer"}
              </span>
              <span className="text-[10px] text-slate-400 capitalize block">
                {user?.role || "Member"}
              </span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
