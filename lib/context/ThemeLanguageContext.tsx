"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";

type Theme = "light" | "dark";
type Language = "en" | "sw";

interface ThemeLanguageContextType {
  theme: Theme;
  language: Language;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const DICTIONARY: Record<string, { en: string; sw: string }> = {
  // Brand & slogans
  brandName: { en: "AgriGenius", sw: "AgriGenius" },
  catchphrase: { en: "Next-Gen Smart Farming", sw: "Kilimo Bora Chenye Akili Bandia" },
  heroTitle1: { en: "Farm Beyond", sw: "Lima Kwa" },
  heroTitle2: { en: "The Limits", sw: "Ufanisi Zaidi" },
  heroSubtitle: {
    en: "Connect with verified buyers, diagnose crop diseases instantly with on-device AI, and access real-time market prices across Kenya.",
    sw: "Ungana na wanunuzi walioidhinishwa, tambua magonjwa ya mimea kwa AI ya papo hapo, na upate bei halisi za soko kote nchini Kenya.",
  },
  getStarted: { en: "Get Started", sw: "Anza Sasa" },
  signIn: { en: "Sign In", sw: "Ingia" },
  login: { en: "Log In", sw: "Ingia" },
  signup: { en: "Create Account", sw: "Fungua Akaunti" },
  welcomeBack: { en: "Welcome Back", sw: "Karibu Tena" },
  welcomeSubtitle: {
    en: "Log in to access your crop diagnoses, live market commodity prices, and direct trades.",
    sw: "Ingia ili kupata uchunguzi wa mazao yako, bei halisi za soko, na biashara za moja kwa moja.",
  },

  // Navigation items
  navHome: { en: "Home", sw: "Nyumbani" },
  navMarket: { en: "Market", sw: "Soko" },
  navScan: { en: "Scan", sw: "Pima AI" },
  navAssistant: { en: "Assistant", sw: "Msaidizi" },
  navProfile: { en: "Profile", sw: "Wasifu" },
  navDashboard: { en: "Dashboard", sw: "Dashibodi" },
  navCropScanner: { en: "Crop Scanner", sw: "Kichanganuzi Mazao" },
  navAIAssistant: { en: "AI Agronomist", sw: "Mtaalamu AI" },
  navMyFarm: { en: "My Farm", sw: "Shamba Langu" },

  // General controls
  lightMode: { en: "Light Mode", sw: "Hali ya Mchana" },
  darkMode: { en: "Dark Mode", sw: "Hali ya Giza" },
  english: { en: "English", sw: "English" },
  swahili: { en: "Kiswahili", sw: "Kiswahili" },
};

const ThemeLanguageContext = createContext<ThemeLanguageContextType | undefined>(undefined);

const THEME_STORAGE_KEY = "agrigenius_theme";
const LANG_STORAGE_KEY = "agrigenius_lang";

export function ThemeLanguageProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  // Initialize from localStorage or prefers-color-scheme on mount
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
      if (storedTheme === "dark" || storedTheme === "light") {
        setThemeState(storedTheme);
        applyThemeClass(storedTheme);
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        setThemeState("dark");
        applyThemeClass("dark");
      } else {
        applyThemeClass("light");
      }

      const storedLang = localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (storedLang === "en" || storedLang === "sw") {
        setLanguageState(storedLang);
      }
    } catch {
      // ignore SSR / storage restrictions
    } finally {
      setMounted(true);
    }
  }, []);

  const applyThemeClass = (t: Theme) => {
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      if (t === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  };

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    applyThemeClass(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch {}
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyThemeClass(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  const setLanguage = useCallback((newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
    } catch {}
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === "en" ? "sw" : "en";
      try {
        localStorage.setItem(LANG_STORAGE_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string): string => {
      const entry = DICTIONARY[key];
      if (!entry) return key;
      return entry[language] || entry.en;
    },
    [language]
  );

  return (
    <ThemeLanguageContext.Provider
      value={{
        theme,
        language,
        toggleTheme,
        setTheme,
        toggleLanguage,
        setLanguage,
        t,
      }}
    >
      {children}
    </ThemeLanguageContext.Provider>
  );
}

export function useThemeLanguage(): ThemeLanguageContextType {
  const ctx = useContext(ThemeLanguageContext);
  if (!ctx) {
    throw new Error("useThemeLanguage must be used within ThemeLanguageProvider");
  }
  return ctx;
}
