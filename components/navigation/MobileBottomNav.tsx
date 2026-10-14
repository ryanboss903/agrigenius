"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import UserAvatar from "@/components/ui/UserAvatar";

const NAV_ITEMS = [
  { href: "/home", label: "Home", type: "home" },
  { href: "/marketplace", label: "Market", type: "market" },
  { href: "/scan", label: "Scan", type: "scan", highlight: true },
  { href: "/assistant", label: "Assistant", type: "assistant" },
  { href: "/profile", label: "Profile", type: "profile" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return null;
  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home";
    return pathname.startsWith(href);
  };

  return (
    <nav className="md:hidden fixed bottom-4 left-3 right-3 z-50 max-w-lg mx-auto pointer-events-none">
      <div
        className="pointer-events-auto flex items-center justify-between bg-white/90 backdrop-blur-2xl rounded-[28px] shadow-[0_12px_36px_rgba(19,78,54,0.12)] border border-slate-200/80 px-2 py-1.5 safe-bottom"
        style={{ height: "66px" }}
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);

          if (item.highlight) {
            // Elevated Center Scanner Button
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative -top-3 flex flex-col items-center group active:scale-95 transition-transform"
              >
                <div
                  className={`w-13 h-13 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300 ${
                    active
                      ? "bg-forest-800 text-white shadow-forest-900/30 ring-3 ring-emerald-400/40"
                      : "bg-forest-900 text-white hover:bg-forest-800 shadow-forest-900/25"
                  }`}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>
                <span className={`text-[10px] font-bold tracking-tight mt-0.5 ${active ? "text-forest-800" : "text-slate-500"}`}>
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
                active ? "text-forest-800" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <div
                className={`relative flex items-center justify-center w-10 h-7 rounded-xl transition-colors duration-200 ${
                  active ? "bg-forest-50" : "bg-transparent"
                }`}
              >
                {item.type === "home" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                )}

                {item.type === "market" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                )}

                {item.type === "assistant" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.3 : 1.8} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                )}

                {item.type === "profile" && (
                  <UserAvatar
                    name={user?.full_name || "Farmer"}
                    size="xs"
                    className={active ? "ring-2 ring-forest-700" : "opacity-80"}
                  />
                )}
              </div>

              <span
                className={`text-[10px] tracking-tight mt-0.5 ${
                  active ? "font-bold text-forest-800" : "font-medium text-slate-500"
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
