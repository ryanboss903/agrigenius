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

  const isAssistant = pathname.startsWith("/assistant");

  if (isFullscreen) {
    return (
      <main className="min-h-dvh">
        {children}
        <PwaInstaller />
      </main>
    );
  }

  if (isAssistant) {
    return (
      <div className="h-dvh max-h-dvh flex flex-col bg-[#fafaf8] dark:bg-slate-950 transition-colors duration-200 overflow-hidden">
        <main className="flex-1 h-full max-h-full overflow-hidden w-full flex flex-col">
          {children}
        </main>
        <PwaInstaller />
      </div>
    );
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

      {/* PWA Prompt */}
      <PwaInstaller />
    </div>
  );
}
