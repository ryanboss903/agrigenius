"use client";

import { useRouter } from "next/navigation";
import InstagramHeader from "@/components/navigation/InstagramHeader";
import { useThemeLanguage } from "@/lib/context/ThemeLanguageContext";

export default function SplashPage() {
  const router = useRouter();
  const { t, language } = useThemeLanguage();

  return (
    <div className="relative min-h-dvh w-full overflow-hidden flex flex-col justify-between bg-slate-950 text-white select-none">
      {/* High-definition cinematic background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/agrigenius_hero.jpg"
          alt="AgriGenius Kenyan highland agriculture"
          className="w-full h-full object-cover object-center filter saturate-[1.15] contrast-[1.05]"
        />
        {/* Multilayered rich photographic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/50" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-emerald-950/20 to-black/70 pointer-events-none" />
      </div>

      {/* 1. Instagram-Style Top Navbar: AgriGenius wordmark, language toggle, dark mode toggle, profile icon */}
      <div className="relative z-20 pt-2 sm:pt-4">
        <InstagramHeader variant="hero" />
      </div>

      {/* Center Spacer */}
      <div className="flex-1" />

      {/* Bottom Content Area */}
      <div className="relative z-10 px-6 pb-10 max-w-md mx-auto w-full flex flex-col">
        {/* Creative Typographic Eyebrow (No generic badge with dot) */}
        <div className="flex items-center gap-3 mb-3.5">
          <div className="h-0.5 w-7 bg-emerald-400 rounded-full" />
          <span className="text-[11px] sm:text-xs font-black tracking-[0.22em] uppercase text-emerald-300 font-mono">
            {t("catchphrase")}
          </span>
        </div>

        {/* Editorial Punchy Headline */}
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase leading-[0.95] text-white drop-shadow-md mb-4">
          {language === "en" ? (
            <>
              FARM BEYOND <br />
              <span className="text-emerald-400">YOUR LIMITS.</span>
            </>
          ) : (
            <>
              LIMA ZAIDI <br />
              <span className="text-emerald-400">YA MIPAKA YAKO.</span>
            </>
          )}
        </h1>

        {/* Clean subtitle */}
        <p className="text-white/85 text-[14px] leading-relaxed font-normal mb-8 max-w-sm drop-shadow-sm">
          {t("heroSubtitle")}
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Primary Action Button */}
          <button
            onClick={() => router.push("/signup")}
            className="w-full bg-white text-slate-900 hover:bg-slate-100 active:scale-[0.98] py-4 rounded-full font-extrabold text-[15px] shadow-2xl transition-all flex items-center justify-center gap-2"
          >
            <span>{t("getStarted")}</span>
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

          {/* Secondary Action Button */}
          <button
            onClick={() => router.push("/login")}
            className="w-full bg-white/10 hover:bg-white/20 active:scale-[0.98] backdrop-blur-xl border border-white/20 text-white py-4 rounded-full font-bold text-[15px] shadow-lg transition-all flex items-center justify-center"
          >
            <span>{language === "en" ? "Sign In to Account" : "Ingia kwenye Akaunti"}</span>
          </button>
        </div>

        {/* Minimal Footer Note */}
        <p className="text-center text-[11px] text-white/50 mt-6 tracking-wide font-mono">
          AgriGenius Kenya • 100% Real Market Data & On-Device AI
        </p>
      </div>
    </div>
  );
}
