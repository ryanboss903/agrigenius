"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import LocationPill from "@/components/ui/LocationPill";
import UserAvatar from "@/components/ui/UserAvatar";

const MAIN_NAV = [
  { href: "/home", label: "Dashboard" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/scan", label: "Crop Scanner" },
  { href: "/assistant", label: "AI Assistant" },
  { href: "/farm", label: "My Farm" },
];

export default function DesktopNav() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;
  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home";
    return pathname.startsWith(href);
  };

  return (
    <header className="hidden md:flex fixed top-0 left-0 right-0 z-50 h-16 items-center bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-2xs">
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo & Location Pill */}
        <div className="flex items-center gap-4">
          <Link href="/home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-forest-800 flex items-center justify-center text-white shadow-2xs group-hover:scale-105 transition-transform">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20h10" />
                <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
              </svg>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold text-slate-900 tracking-tight font-display">
                AgriGenius
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-md">
                KE
              </span>
            </div>
          </Link>

          {/* Real-time Location Pinpoint & Detection */}
          <LocationPill />
        </div>

        {/* Navigation links */}
        <nav className="flex items-center gap-1">
          {MAIN_NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-forest-50 text-forest-900 border border-forest-100 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right section: Notifications & Profile */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <Link
            href="/notifications"
            className="relative w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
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
            className="flex items-center gap-2.5 pl-2 pr-3.5 py-1.5 rounded-xl border border-transparent hover:border-slate-200 hover:bg-slate-50 transition-all"
          >
            <UserAvatar name={user?.full_name || "Farmer"} size="sm" showBadge={user?.verified} />
            <div className="text-left hidden lg:block">
              <span className="text-xs font-bold text-slate-900 block max-w-[120px] truncate leading-tight">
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
