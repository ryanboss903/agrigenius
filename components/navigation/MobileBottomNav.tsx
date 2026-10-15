"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();
  const { t } = useThemeLanguage();

  if (!isAuthenticated) return null;
  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home";
    return pathname.startsWith(href);
  };

  const tabs = [
    {
      href: "/home",
      label: t("navHome"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth={a ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          {a && <path d="M9 22V12h6v10" fill="white" stroke="white" strokeWidth="1" />}
        </svg>
      ),
    },
    {
      href: "/marketplace",
      label: t("navMarket"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth={a ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
    },
    {
      href: "/scan",
      label: t("navScan"),
      center: true,
      icon: (_a?: boolean) => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      ),
    },
    {
      href: "/assistant",
      label: t("navAssistant"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth={a ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      href: "/profile",
      label: t("navProfile"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth={a ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 select-none">
      {/* Solid white bar with top border */}
      <div
        className="bg-white border-t border-slate-200 flex items-center justify-around safe-bottom"
        style={{ height: "72px", paddingBottom: "env(safe-area-inset-bottom, 8px)" }}
      >
        {tabs.map((tab) => {
          const active = isActive(tab.href);

          if (tab.center) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center justify-center -mt-5 active:scale-95 transition-transform"
                title={tab.label}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all ${
                  active
                    ? "bg-forest-800 text-white shadow-forest-900/30"
                    : "bg-forest-800 text-white shadow-forest-900/20 hover:shadow-forest-900/30"
                }`}>
                  {tab.icon(active)}
                </div>
                <span className={`text-[10px] font-bold mt-1 ${active ? "text-forest-800" : "text-slate-500"}`}>
                  {tab.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-2 py-1 transition-colors active:scale-95 ${
                active ? "text-forest-800" : "text-slate-400"
              }`}
              title={tab.label}
            >
              <div className={`flex items-center justify-center w-7 h-7 rounded-lg transition-colors ${
                active ? "bg-forest-50" : ""
              }`}>
                {tab.icon(active)}
              </div>
              <span className={`text-[10px] ${active ? "font-bold text-forest-800" : "font-medium text-slate-400"}`}>
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
