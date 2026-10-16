"use client";

import { usePathname } from "next/navigation";
import MobileBottomNav from "@/components/navigation/MobileBottomNav";
import DesktopNav from "@/components/navigation/DesktopNav";
import PwaInstaller from "@/components/pwa/PwaInstaller";

// Only hide navigation bars on pure fullscreen auth & onboarding flows
const FULLSCREEN_ROUTES = ["/splash", "/login", "/signup", "/onboarding"];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isFullscreen =
    pathname === "/" ||
    FULLSCREEN_ROUTES.some((r) => pathname.startsWith(r));

  if (isFullscreen) {
    return (
      <main className="min-h-dvh">
        {children}
        <PwaInstaller />
      </main>
    );
  }

  const isAssistant = pathname.startsWith("/assistant");

  return (
    <div
      className={`min-h-dvh flex flex-col bg-[#fafaf8] dark:bg-slate-950 transition-colors duration-200 ${
        isAssistant ? "h-dvh max-h-dvh overflow-hidden" : ""
      }`}
    >
      {/* Desktop & Tablet Top Navigation */}
      <DesktopNav />

      {/* Main Content Area: padded for top desktop bar and floating mobile bottom dock */}
      <main
        className={`flex-1 w-full ${
          isAssistant
            ? "h-full overflow-hidden flex flex-col md:pt-16"
            : "pb-28 md:pb-12 md:pt-16"
        }`}
      >
        {children}
      </main>

      {/* Mobile Floating Bottom Dock */}
      <MobileBottomNav />

      {/* PWA Prompt */}
      <PwaInstaller />
    </div>
  );
}
