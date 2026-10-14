"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth/AuthContext";

export default function RootPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    if (isLoading) return;
    const target = isAuthenticated ? "/home" : "/splash";
    router.replace(target);

    // Hard fallback if client router navigation stalls
    const timeout = setTimeout(() => {
      if (typeof window !== "undefined") {
        window.location.replace(target);
      }
    }, 1200);

    return () => clearTimeout(timeout);
  }, [isAuthenticated, isLoading, router]);

  // Show manual fallback after 2s so user is NEVER stuck infinitely
  useEffect(() => {
    const timer = setTimeout(() => setShowFallback(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center bg-white px-6 text-center">
      {/* Brand logo & spinner */}
      <div className="w-14 h-14 rounded-2xl bg-forest-800 text-white flex items-center justify-center font-bold text-xl shadow-lg mb-4">
        🌱
      </div>

      <div className="w-8 h-8 rounded-full border-3 border-forest-800 border-t-transparent animate-spin mb-4" />

      <p className="text-sm font-bold text-gray-900 font-display">
        Loading AgriGenius...
      </p>
      <p className="text-xs text-gray-500 mt-1">
        Calibrating farm intelligence
      </p>

      {showFallback && (
        <div className="mt-6 pt-4 border-t border-gray-100 animate-fade-in">
          <p className="text-xs text-gray-500 mb-3">Taking longer than usual?</p>
          <Link
            href="/splash"
            className="inline-flex items-center gap-2 bg-forest-800 text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-xs hover:bg-forest-900 transition-all"
          >
            <span>Continue to Welcome Page</span>
            <span>→</span>
          </Link>
        </div>
      )}
    </div>
  );
}
