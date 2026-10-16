"use client";

import { usePathname } from "next/navigation";
import MobileBottomNav from "@/components/navigation/MobileBottomNav";
import DesktopNav from "@/components/navigation/DesktopNav";

// Only hide navigation bars on pure fullscreen auth & onboarding flows
const FULLSCREEN_ROUTES = ["/splash", "/login", "/signup", "/onboarding"];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isFullscreen =
    pathname === "/" ||
    FULLSCREEN_ROUTES.some((r) => pathname.startsWith(r));

  if (isFullscreen) {
    return <main className="min-h-dvh">{children}</main>;
  }

  return (
    <div className="min-h-dvh flex flex-col bg-[#fafaf8] dark:bg-slate-950 transition-colors duration-200">
      {/* Desktop & Tablet Top Navigation */}
      <DesktopNav />

      {/* Main Content Area: padded for top desktop bar and floating mobile bottom dock */}
      <main className="flex-1 pb-28 md:pb-12 md:pt-16 w-full">
        {children}
      </main>

      {/* Mobile Floating Bottom Dock */}
      <MobileBottomNav />
    </div>
  );
}
