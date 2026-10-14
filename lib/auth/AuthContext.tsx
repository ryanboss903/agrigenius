"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import { api } from "@/lib/api/client";

export interface User {
  id: string;
  phone_number: string;
  full_name: string | null;
  county: string | null;
  subcounty: string | null;
  latitude: number | null;
  longitude: number | null;
  crops_grown: string[];
  onboarding_completed: boolean;
  role: "farmer" | "buyer" | "admin";
  verified: boolean;
  created_at: string;
  updated_at?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (phone_number: string, password: string) => Promise<void>;
  signup: (data: {
    phone_number: string;
    password: string;
    full_name?: string;
    county?: string;
    role?: string;
  }) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

const PUBLIC_ROUTES = ["/splash", "/login", "/signup"];
const TOKEN_KEY = "agrigenius_token";
const LEGACY_TOKEN_KEY = "farmers_ai_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Load session from localStorage on mount (supports agrigenius_token and legacy token)
  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY) || localStorage.getItem(LEGACY_TOKEN_KEY);
    if (stored) {
      setToken(stored);
      api.auth
        .me(stored)
        .then((data) => {
          setUser(data.user);
        })
        .catch(() => {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(LEGACY_TOKEN_KEY);
          setToken(null);
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  // Route protection: unauthenticated → /login, authenticated but not onboarded → /onboarding
  useEffect(() => {
    if (isLoading) return;
    const isPublic = PUBLIC_ROUTES.some(
      (r) => pathname === r || pathname === "/"
    );
    if (!token && !isPublic) {
      router.replace("/login");
      return;
    }
    // Once logged in, push to onboarding if not completed yet
    if (token && user && !user.onboarding_completed && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
  }, [token, isLoading, pathname, router, user]);

  const login = useCallback(
    async (phone_number: string, password: string) => {
      const data = await api.auth.login({ phone_number, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setUser(data.user);
      // If farmer hasn't completed onboarding yet, send them there first
      if (data.user?.onboarding_completed) {
        router.replace("/home");
      } else {
        router.replace("/onboarding");
      }
    },
    [router]
  );

  const signup = useCallback(
    async (body: {
      phone_number: string;
      password: string;
      full_name?: string;
      county?: string;
      role?: string;
    }) => {
      const data = await api.auth.signup(body);
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setUser(data.user);
      router.replace("/onboarding");
    },
    [router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    setToken(null);
    setUser(null);
    router.replace("/login");
  }, [router]);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...updates } : null));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!token && !!user,
        login,
        signup,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
