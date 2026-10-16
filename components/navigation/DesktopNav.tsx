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
  const { theme, toggleTheme, language, toggleLanguage } = useThemeLanguage();

  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home" || pathname === "/";
    return pathname.startsWith(href);
  };

  // Exactly 5 items in the requested order: Home, Marketplace, Scan, AI Assistant, Profile
  const navLinks = [
    { href: "/home", label: language === "en" ? "Home" : "Nyumbani" },
    { href: "/marketplace", label: language === "en" ? "Marketplace" : "Soko" },
    { href: "/scan", label: language === "en" ? "Crop Scanner" : "Pima Mazao", isCenter: true },
    { href: "/assistant", label: language === "en" ? "AI Assistant" : "Msaidizi AI" },
    { href: "/profile", label: language === "en" ? "Profile" : "Wasifu" },
  ];

  return (
    <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 h-16 items-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 shadow-2xs transition-colors duration-200">
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left: Brand & Location */}
        <div className="flex items-center gap-5">
          <Link href="/home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#14532d] flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
              <svg
                width="20"
                height="20"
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
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight font-display">
                AgriGenius
              </span>
              <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold px-1.5 py-0.5 rounded-md border border-emerald-500/20">
                KE
              </span>
            </div>
          </Link>

          {isAuthenticated && <LocationPill />}
        </div>

        {/* Center: Navigation Links (Home, Marketplace, Scan, AI Assistant, Profile) */}
        <nav className="flex items-center gap-1">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all duration-200 flex items-center gap-1.5 ${
                  active
                    ? "bg-emerald-50 dark:bg-emerald-950/40 text-[#14532d] dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60 shadow-2xs"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/60"
                }`}
              >
                {item.isCenter && (
                  <span className="w-2 h-2 rounded-full bg-[#14532d] dark:bg-emerald-400 animate-pulse" />
                )}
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
          {isAuthenticated ? (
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
          ) : (
            <Link
              href="/login"
              className="px-4 py-1.5 rounded-xl bg-[#14532d] hover:bg-[#0f4023] text-white text-xs font-bold transition-all shadow-xs"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
