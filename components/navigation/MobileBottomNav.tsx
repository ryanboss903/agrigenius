"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";
import UserAvatar from "@/components/ui/UserAvatar";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();
  const { t } = useThemeLanguage();

  if (!isAuthenticated) return null;
  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home";
    return pathname.startsWith(href);
  };

  const navItems = [
    {
      href: "/home",
      label: t("navHome"),
      active: isActive("/home"),
      icon: (active: boolean) => (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={active ? 1.5 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          {active && <polyline points="9 22 9 12 15 12 15 22" fill="white" />}
        </svg>
      ),
    },
    {
      href: "/marketplace",
      label: t("navMarket"),
      active: isActive("/marketplace"),
      icon: (active: boolean) => (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={active ? 1.5 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
    },
    {
      href: "/scan",
      label: t("navScan"),
      highlight: true,
      active: isActive("/scan"),
      icon: (_active?: boolean) => (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      ),
    },
    {
      href: "/assistant",
      label: t("navAssistant"),
      active: isActive("/assistant"),
      icon: (active: boolean) => (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={active ? 1.5 : 2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      href: "/profile",
      label: t("navProfile"),
      active: isActive("/profile"),
      isAvatar: true,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-3 left-3 right-3 z-50 max-w-lg mx-auto pointer-events-none select-none">
      <div
        className="pointer-events-auto flex items-center justify-between bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl rounded-[28px] shadow-[0_12px_36px_rgba(0,0,0,0.18)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.5)] border border-slate-200/80 dark:border-slate-800 px-2 py-1.5 safe-bottom transition-colors duration-200"
        style={{ height: "66px" }}
      >
        {navItems.map((item) => {
          if (item.highlight) {
            // Elevated Center Scanner Button (Instagram-reel / action style)
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative -top-3.5 flex flex-col items-center group active:scale-95 transition-transform"
                title={item.label}
              >
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                    item.active
                      ? "bg-gradient-to-br from-emerald-500 to-forest-800 text-white shadow-emerald-900/40 ring-3 ring-emerald-400/40"
                      : "bg-[#134e36] text-white hover:bg-forest-700 shadow-forest-900/30"
                  }`}
                >
                  {item.icon && item.icon(item.active)}
                </div>
                <span
                  className={`text-[10px] font-extrabold tracking-tight mt-1 ${
                    item.active
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          }

          if (item.isAvatar) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex-1 flex flex-col items-center justify-center py-1 rounded-2xl transition-all duration-200 active:scale-95 ${
                  item.active
                    ? "text-forest-800 dark:text-emerald-400"
                    : "text-slate-400 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
                title={item.label}
              >
                <div
                  className={`relative flex items-center justify-center w-10 h-7 rounded-xl transition-colors duration-200 ${
                    item.active
                      ? "bg-emerald-50 dark:bg-slate-800"
                      : "bg-transparent"
                  }`}
                >
                  <UserAvatar
                    name={user?.full_name || "Farmer"}
                    size="xs"
                    className={
                      item.active
                        ? "ring-2 ring-emerald-600 dark:ring-emerald-400"
                        : "opacity-85"
                    }
                  />
                </div>
                <span
                  className={`text-[10px] tracking-tight mt-0.5 ${
                    item.active
                      ? "font-extrabold text-emerald-800 dark:text-emerald-400"
                      : "font-semibold text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center justify-center py-1 rounded-2xl transition-all duration-200 active:scale-95 ${
                item.active
                  ? "text-[#134e36] dark:text-emerald-400"
                  : "text-slate-400 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
              title={item.label}
            >
              <div
                className={`relative flex items-center justify-center w-10 h-7 rounded-xl transition-colors duration-200 ${
                  item.active
                    ? "bg-emerald-50 dark:bg-slate-800"
                    : "bg-transparent"
                }`}
              >
                {item.icon && item.icon(item.active)}
              </div>
              <span
                className={`text-[10px] tracking-tight mt-0.5 ${
                  item.active
                    ? "font-extrabold text-[#134e36] dark:text-emerald-400"
                    : "font-semibold text-slate-500 dark:text-slate-400"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
