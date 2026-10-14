"use client";

import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import DesktopNav from "@/components/navigation/DesktopNav";
import MobileBottomNav from "@/components/navigation/MobileBottomNav";

const NO_SHELL_ROUTES = ["/splash", "/login", "/signup", "/onboarding"];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isAuthenticated } = useAuth();

  const hideShell =
    NO_SHELL_ROUTES.some((r) => pathname.startsWith(r)) ||
    pathname === "/" ||
    !isAuthenticated;

  if (hideShell) {
    return <main className="min-h-dvh">{children}</main>;
  }

  return (
    <>
      <DesktopNav />
      <main className="min-h-dvh md:pt-16 pb-24 md:pb-0">{children}</main>
      <MobileBottomNav />
    </>
  );
}
