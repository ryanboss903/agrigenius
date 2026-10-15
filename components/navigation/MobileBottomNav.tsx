"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";

interface NavTab {
  href: string;
  label: string;
  icon: (active: boolean) => React.ReactNode;
  center?: boolean;
}

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useThemeLanguage();

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home";
    return pathname.startsWith(href);
  };

  const tabs: NavTab[] = [
    {
      href: "/home",
      label: t("navDashboard"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth={a ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      href: "/farm",
      label: t("navMyFarm"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={a ? 2.4 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22v-9" />
          <path d="M12 13C12 7.5 7.5 7 7 7c0 5.5 5 6 5 6z" />
          <path d="M12 10c0-4.5 4.5-5 5-5 0 4.5-5 5-5 5z" />
        </svg>
      ),
    },
    {
      href: "/scan",
      label: t("navScan"),
      center: true,
      icon: (_a?: boolean) => (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <circle cx="12" cy="12" r="3.5" />
          <line x1="12" y1="2" x2="12" y2="4" />
          <line x1="12" y1="20" x2="12" y2="22" />
          <line x1="2" y1="12" x2="4" y2="12" />
          <line x1="20" y1="12" x2="22" y2="12" />
        </svg>
      ),
    },
    {
      href: "/marketplace",
      label: t("navMarket"),
      icon: (a: boolean) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth={a ? 1.6 : 2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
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
    <nav className="fixed bottom-0 sm:bottom-4 left-0 right-0 z-50 select-none px-0 sm:px-4 pointer-events-none">
      {/* Sleek dock with glassmorphism and rounded corners on desktop/tablet */}
      <div
        className="pointer-events-auto max-w-lg mx-auto bg-white/95 backdrop-blur-md border-t sm:border border-slate-200/90 sm:rounded-3xl sm:shadow-lg flex items-center justify-around safe-bottom px-2"
        style={{ height: "68px", paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        {tabs.map((tab) => {
          const active = isActive(tab.href);

          if (tab.center) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="flex flex-col items-center justify-center -mt-6 active:scale-95 transition-transform"
                title={tab.label}
              >
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center shadow-md transition-all ${
                    active
                      ? "bg-forest-800 text-white shadow-forest-900/40 ring-4 ring-white"
                      : "bg-forest-800 text-white shadow-forest-900/25 hover:shadow-forest-900/35 ring-4 ring-white"
                  }`}
                >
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
                active ? "text-forest-800" : "text-slate-400 hover:text-slate-600"
              }`}
              title={tab.label}
            >
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-xl transition-colors ${
                  active ? "bg-forest-50 text-forest-800" : ""
                }`}
              >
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
