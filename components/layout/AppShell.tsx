"use client";

import { usePathname } from "next/navigation";
import MobileBottomNav from "@/components/navigation/MobileBottomNav";

// Only hide bottom nav on pure fullscreen auth & onboarding flows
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
    <>
      <main className="min-h-dvh pb-24">{children}</main>
      <MobileBottomNav />
    </>
  );
}
