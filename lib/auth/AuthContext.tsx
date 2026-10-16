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
const USER_KEY = "agrigenius_user";
const LEGACY_TOKEN_KEY = "farmers_ai_token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // 1. Immediately restore session from localStorage on initial load
  useEffect(() => {
    try {
      const storedToken =
        localStorage.getItem(TOKEN_KEY) || localStorage.getItem(LEGACY_TOKEN_KEY);
      const storedUserRaw = localStorage.getItem(USER_KEY);

      if (storedToken) {
        setToken(storedToken);

        if (storedUserRaw) {
          try {
            const parsedUser = JSON.parse(storedUserRaw);
            if (parsedUser && parsedUser.id) {
              setUser(parsedUser);
            }
          } catch (e) {
            console.warn("Failed to parse cached user:", e);
          }
        }

        // Silent background validation - NEVER log the user out due to offline/network issues
        api.auth
          .me(storedToken)
          .then((data) => {
            if (data?.user) {
              setUser(data.user);
              localStorage.setItem(USER_KEY, JSON.stringify(data.user));
            }
          })
          .catch((err: any) => {
            // Only invalidate if the server explicitly responded with HTTP 401 Unauthorized
            if (err?.status === 401) {
              console.warn("Session expired on server (401), logging out.");
              localStorage.removeItem(TOKEN_KEY);
              localStorage.removeItem(USER_KEY);
              localStorage.removeItem(LEGACY_TOKEN_KEY);
              setToken(null);
              setUser(null);
            } else {
              // Network/offline error: Keep session alive!
              console.info("Offline/local mode: keeping active session.");
            }
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        setIsLoading(false);
      }
    } catch {
      setIsLoading(false);
    }
  }, []);

  // 2. Persistent Route Redirection
  useEffect(() => {
    if (isLoading) return;

    const isPublic = PUBLIC_ROUTES.some(
      (r) => pathname === r || pathname === "/"
    );

    // If unauthenticated and on a protected screen, send to /login
    if (!token && !isPublic) {
      router.replace("/login");
      return;
    }

    // If authenticated and visiting root / or splash / login / signup, go straight to /home
    if (token && user) {
      if (pathname === "/" || pathname === "/splash" || pathname === "/login" || pathname === "/signup") {
        if (user.onboarding_completed) {
          router.replace("/home");
        } else {
          router.replace("/onboarding");
        }
        return;
      }

      // If user hasn't completed onboarding yet, ensure they complete it
      if (!user.onboarding_completed && pathname !== "/onboarding") {
        router.replace("/onboarding");
      }
    }
  }, [token, user, isLoading, pathname, router]);

  const login = useCallback(
    async (phone_number: string, password: string) => {
      const data = await api.auth.login({ phone_number, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      if (data.user) {
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      }
      setToken(data.token);
      setUser(data.user);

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
      if (data.user) {
        localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      }
      setToken(data.token);
      setUser(data.user);
      router.replace("/onboarding");
    },
    [router]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
    setToken(null);
    setUser(null);
    router.replace("/login");
  }, [router]);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    });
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
