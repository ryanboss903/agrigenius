function getApiBase(): string {
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!envUrl) {
    return "/api";
  }
  const trimmed = envUrl.trim().replace(/\/+$/, "");
  if (trimmed.endsWith("/api")) {
    return trimmed;
  }
  return `${trimmed}/api`;
}

export function buildApiUrl(endpoint: string): string {
  const base = getApiBase();
  let path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  if (base.endsWith("/api") && path.startsWith("/api/")) {
    path = path.slice(4);
  }
  return `${base}${path}`;
}

const API_BASE = getApiBase();

interface FetchOptions extends RequestInit {
  token?: string;
}

export async function apiFetch<T = any>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, headers, ...rest } = options;
  const authHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(headers as Record<string, string>),
  };

  const url = buildApiUrl(endpoint);
  
  let res: Response;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    res = await fetch(url, {
      headers: authHeaders,
      signal: options.signal || controller.signal,
      ...rest,
    });
  } catch (err: any) {
    if (err.name === "AbortError") {
      throw new Error("Request timed out (10s). The backend server may be waking up or unreachable.");
    }
    throw new Error(`Network error connecting to backend: ${err.message}`);
  } finally {
    clearTimeout(timeoutId);
  }

  let data: any = {};
  const contentType = res.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    try {
      data = await res.json();
    } catch {
      data = {};
    }
  } else {
    const text = await res.text().catch(() => "");
    if (!res.ok) {
      throw new Error(text || `API error: ${res.status}`);
    }
  }

  if (!res.ok) {
    throw new Error(data.error || data.message || `API error: ${res.status}`);
  }

  return data;
}

export const api = {
  auth: {
    signup: (body: {
      phone_number: string;
      password: string;
      full_name?: string;
      county?: string;
      role?: string;
    }) =>
      apiFetch("/auth/signup", { method: "POST", body: JSON.stringify(body) }),

    login: (body: { phone_number: string; password: string }) =>
      apiFetch("/auth/login", { method: "POST", body: JSON.stringify(body) }),

    me: (token: string) => apiFetch("/auth/me", { token }),
  },

  users: {
    updateMe: (body: {
      full_name?: string;
      county?: string;
      subcounty?: string;
      latitude?: number | null;
      longitude?: number | null;
      crops_grown?: string[];
      onboarding_completed?: boolean;
    }, token: string) =>
      apiFetch("/users/me", { method: "PUT", body: JSON.stringify(body), token }),
  },

  farms: {
    getMe: (token: string) => apiFetch("/farms/me", { token }),
    updateMe: (body: {
      latitude?: number | null;
      longitude?: number | null;
      size_acres?: number;
      primary_crops?: string[];
    }, token: string) =>
      apiFetch("/farms/me", { method: "PUT", body: JSON.stringify(body), token }),
  },

  scans: {
    upload: (body: { image_base64: string; crop_type?: string }, token: string) =>
      apiFetch("/scans/upload", { method: "POST", body: JSON.stringify(body), token }),

    uploadFormData: async (formData: FormData, token: string) => {
      const url = buildApiUrl("/scans/upload");
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Upload error: ${res.status}`);
      }
      return res.json();
    },

    diagnose: (body: { scan_id?: string; image_url?: string; crop_type?: string }, token: string) =>
      apiFetch("/scans/diagnose", { method: "POST", body: JSON.stringify(body), token }),

    patch: (id: string, status: "confirmed" | "uncertain" | "pending_review", token: string) =>
      apiFetch(`/scans/${id}`, { method: "PATCH", body: JSON.stringify({ status }), token }),

    getById: (id: string, token: string) => apiFetch(`/scans/${id}`, { token }),

    history: (token: string) => apiFetch("/scans/history", { token }),
  },

  weather: {
    getForecast: (county?: string, lat?: number, lon?: number) => {
      const params = new URLSearchParams();
      if (county) params.append("county", county);
      if (lat !== undefined) params.append("lat", lat.toString());
      if (lon !== undefined) params.append("lon", lon.toString());
      const query = params.toString() ? `?${params.toString()}` : "";
      return apiFetch(`/weather/forecast${query}`);
    },
    getAdvisory: (crop?: string, county?: string) => {
      const params = new URLSearchParams();
      if (crop) params.append("crop", crop);
      if (county) params.append("county", county);
      const query = params.toString() ? `?${params.toString()}` : "";
      return apiFetch(`/weather/advisory${query}`);
    },
  },

  marketPrices: {
    getAll: () => apiFetch("/market-prices"),
    getTicker: () => apiFetch("/market-prices/ticker"),
    getByCrop: (crop: string) => apiFetch(`/market-prices/${encodeURIComponent(crop)}`),
  },

  listings: {
    getAll: (params?: { crop?: string; county?: string; type?: string }) => {
      const searchParams = new URLSearchParams();
      if (params?.crop) searchParams.append("crop", params.crop);
      if (params?.county) searchParams.append("county", params.county);
      if (params?.type) searchParams.append("type", params.type);
      const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
      return apiFetch(`/listings${query}`);
    },
    getById: (id: string) => apiFetch(`/listings/${id}`),
    create: (
      body: {
        crop_type: string;
        variety?: string;
        quantity: number;
        unit: string;
        asking_price_per_unit: number;
        grade?: string;
        county?: string;
        subcounty?: string;
        available_from?: string;
        available_until?: string;
        latitude?: number;
        longitude?: number;
      },
      token: string
    ) =>
      apiFetch("/listings", {
        method: "POST",
        body: JSON.stringify(body),
        token,
      }),
    getMyListings: (token: string) => apiFetch("/listings/mine", { token }),
    updateStatus: (
      id: string,
      status: "active" | "sold" | "expired" | "cancelled",
      token: string
    ) =>
      apiFetch(`/listings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
        token,
      }),
    delete: (id: string, token: string) =>
      apiFetch(`/listings/${id}`, { method: "DELETE", token }),
  },

  health: () => apiFetch("/health"),
};
