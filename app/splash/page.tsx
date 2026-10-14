"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();
  const [lang, setLang] = useState<"en" | "sw">("en");

  return (
    <div className="relative min-h-dvh w-full overflow-hidden flex flex-col justify-between bg-emerald-950 text-white select-none">
      {/* High-definition cinematic background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/agrigenius_hero.jpg"
          alt="AgriGenius Kenyan highland agriculture"
          className="w-full h-full object-cover object-center filter saturate-[1.15] contrast-[1.05]"
        />
        {/* Multilayered rich photographic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-emerald-950/20 to-black/60 pointer-events-none" />
      </div>

      {/* Top Bar with brand tag & language toggle */}
      <header className="relative z-10 pt-12 px-6 flex items-center justify-between">
        {/* Sleek Floating Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/15 shadow-lg">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[11px] font-extrabold tracking-wider uppercase text-emerald-300">
            AgriGenius Kenya
          </span>
        </div>

        {/* Minimalist Language Switcher */}
        <button
          onClick={() => setLang(lang === "en" ? "sw" : "en")}
          className="px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-xl border border-white/15 text-xs font-bold text-white hover:bg-black/60 transition-all flex items-center gap-1.5"
          title="Switch language"
        >
          <span>{lang === "en" ? "🇰🇪 Kiswahili" : "🇬🇧 English"}</span>
        </button>
      </header>

      {/* Center Spacer / Visual breath */}
      <div className="flex-1" />

      {/* Bottom Content Area */}
      <div className="relative z-10 px-6 pb-10 max-w-md mx-auto w-full flex flex-col">
        {/* Mini kicker pill */}
        <div className="inline-flex items-center gap-2 mb-4 w-fit px-3 py-1 rounded-full bg-emerald-900/60 backdrop-blur-md border border-emerald-500/30">
          <span className="text-xs">🌱</span>
          <span className="text-[11px] font-bold tracking-widest uppercase text-emerald-200">
            {lang === "en" ? "Next-Gen Smart Farming" : "Kilimo Bora Chenye Akili Bandia"}
          </span>
        </div>

        {/* Editorial Punchy Headline */}
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-[0.95] text-white drop-shadow-md mb-4">
          {lang === "en" ? (
            <>
              FARM BEYOND <br />
              <span className="text-emerald-400">THE LIMITS.</span>
            </>
          ) : (
            <>
              LIMA KWA <br />
              <span className="text-emerald-400">UFANISI ZAIDI.</span>
            </>
          )}
        </h1>

        {/* Clean subtitle */}
        <p className="text-white/80 text-[14px] leading-relaxed font-normal mb-8 max-w-sm drop-shadow-sm">
          {lang === "en"
            ? "Connect with verified buyers, diagnose crop diseases instantly with on-device AI, and access live market prices."
            : "Ungana na wanunuzi walioidhinishwa, tambua magonjwa ya mimea kwa AI, na upate bei halisi za soko kila siku."}
        </p>

        {/* Action Buttons styled like the user reference */}
        <div className="space-y-3">
          {/* Primary Action Button (White Pill) */}
          <button
            onClick={() => router.push("/signup")}
            className="w-full bg-white text-slate-900 hover:bg-slate-100 active:scale-[0.98] py-4 rounded-full font-extrabold text-[15px] shadow-2xl transition-all flex items-center justify-center gap-2"
          >
            <span>{lang === "en" ? "Get Started" : "Anza Sasa"}</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          {/* Secondary Action Button (Frosted Glass Pill) */}
          <button
            onClick={() => router.push("/login")}
            className="w-full bg-white/10 hover:bg-white/20 active:scale-[0.98] backdrop-blur-xl border border-white/20 text-white py-4 rounded-full font-bold text-[15px] shadow-lg transition-all flex items-center justify-center"
          >
            <span>{lang === "en" ? "Sign In to Account" : "Ingia kwenye Akaunti"}</span>
          </button>
        </div>

        {/* Minimal Footer Note */}
        <p className="text-center text-[11px] text-white/50 mt-6 tracking-wide">
          AgriGenius Kenya • 100% Real Market Data & On-Device AI
        </p>
      </div>
    </div>
  );
}
