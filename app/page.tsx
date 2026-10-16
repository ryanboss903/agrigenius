"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthContext";
import SplashPage from "@/app/splash/page";

export default function RootPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      if (user?.onboarding_completed) {
        router.replace("/home");
      } else {
        router.replace("/onboarding");
      }
    }
  }, [isAuthenticated, isLoading, user, router]);

  // While resolving session, show the official AgriGenius preloader
  if (isLoading) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-[#f8fafc] dark:bg-slate-950 px-6 select-none transition-colors duration-200">
        <div className="relative flex flex-col items-center text-center">
          {/* Subtle Ambient Glow */}
          <div className="absolute w-36 h-36 rounded-full bg-emerald-500/15 blur-2xl -z-10 animate-pulse" />

          {/* AgriGenius Sprout Emblem */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#166534] via-[#14532d] to-[#052e16] text-white flex items-center justify-center shadow-xl shadow-emerald-950/20 ring-1 ring-emerald-500/20 mb-4 animate-scale-in">
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-emerald-300"
            >
              <path d="M12 22v-9" />
              <path d="M12 13C12 7.5 7.5 7 7 7c0 5.5 5 6 5 6z" />
              <path d="M12 10c0-4.5 4.5-5 5-5 0 4.5-5 5-5 5z" />
            </svg>
          </div>

          {/* Brand Wordmark & Single Unified Tagline */}
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white font-display">
            AgriGenius
          </h1>
          <p className="text-xs font-semibold tracking-wide text-emerald-800 dark:text-emerald-400 mt-1 uppercase font-mono">
            Farm Beyond Your Limits
          </p>

          {/* Minimal Skeleton Progress Shimmer */}
          <div className="w-40 h-1 bg-slate-200 dark:bg-slate-800 rounded-full mt-6 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-400 rounded-full animate-progress" />
          </div>
        </div>
      </div>
    );
  }

  // If authenticated and ready, the router redirects to /home
  if (isAuthenticated) {
    return null;
  }

  // Unauthenticated visitors land straight into the Welcome Splash experience
  return <SplashPage />;
}
