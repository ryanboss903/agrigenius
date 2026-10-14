"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const LANGUAGES = [
  { code: "en", name: "English", native: "English" },
  { code: "sw", name: "Swahili", native: "Kiswahili" },
];

export default function SplashPage() {
  const router = useRouter();
  const [selected, setSelected] = useState("en");

  return (
    <div className="min-h-dvh bg-white flex flex-col relative overflow-hidden">
      {/* Hero image */}
      <div className="relative w-full h-[55vh] md:h-[50vh] overflow-hidden">
        <img
          src="/assets/welcome_farmer.png"
          alt="Kenyan farmer in a lush green field"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-white" />
      </div>

      {/* Content */}
      <div className="flex-1 px-6 -mt-4 z-10 flex flex-col justify-between">
        <div>
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Grow smarter<br />
              with <span className="text-forest-800">AI.</span>
            </h1>
            <p className="text-slate-500 text-sm mt-3 px-4 leading-relaxed max-w-md mx-auto">
              Join Kenya&apos;s leading platform for precision farming, crop diagnostics, and direct market access.
            </p>
          </div>

          {/* Language selector */}
          <div className="max-w-sm mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 text-center mb-3">
              Select your language
            </p>
            <div className="space-y-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelected(lang.code)}
                  className={`w-full p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between active:scale-[0.99] ${
                    selected === lang.code
                      ? "border-forest-800 bg-forest-50/50 shadow-sm"
                      : "border-slate-100 bg-white hover:border-slate-200"
                  }`}
                >
                  <span className="font-semibold text-slate-900 text-sm">
                    {lang.name}
                  </span>
                  <span className="text-xs text-slate-400">{lang.native}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pb-8 pt-6 space-y-3 max-w-sm mx-auto w-full">
          <button
            onClick={() => router.push("/signup")}
            className="w-full bg-forest-800 text-white py-4 rounded-2xl font-bold text-[15px] shadow-lg shadow-emerald-950/20 hover:bg-forest-900 active:scale-[0.99] transition-all"
          >
            Get Started
          </button>
          <div className="text-center text-xs text-slate-500">
            Already have an account?{" "}
            <button
              onClick={() => router.push("/login")}
              className="font-bold text-forest-800 hover:underline"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
