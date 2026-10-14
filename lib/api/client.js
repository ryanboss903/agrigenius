"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
exports.apiFetch = apiFetch;
function getApiBase() {
    const envUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!envUrl) return "/api";
    const trimmed = envUrl.trim().replace(/\/+$/, "");
    if (trimmed.endsWith("/api")) return trimmed;
    return `${trimmed}/api`;
}
function buildApiUrl(endpoint) {
    const base = getApiBase();
    let path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    if (base.endsWith("/api") && path.startsWith("/api/")) {
        path = path.slice(4);
    }
    return `${base}${path}`;
}
const API_BASE = getApiBase();
async function apiFetch(endpoint, options = {}) {
    const { token, headers, ...rest } = options;
    const authHeaders = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
    };
    const url = buildApiUrl(endpoint);
    let res;
    try {
        res = await fetch(url, {
            headers: authHeaders,
            ...rest,
        });
    }
    catch (err) {
        throw new Error(`Network error connecting to backend: ${err.message}`);
    }
    let data = {};
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
        try {
            data = await res.json();
        }
        catch {
            data = {};
        }
    }
    else {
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
exports.api = {
    auth: {
        signup: (body) => apiFetch("/auth/signup", { method: "POST", body: JSON.stringify(body) }),
        login: (body) => apiFetch("/auth/login", { method: "POST", body: JSON.stringify(body) }),
        me: (token) => apiFetch("/auth/me", { token }),
    },
    users: {
        updateMe: (body, token) => apiFetch("/users/me", { method: "PUT", body: JSON.stringify(body), token }),
    },
    farms: {
        getMe: (token) => apiFetch("/farms/me", { token }),
        updateMe: (body, token) => apiFetch("/farms/me", { method: "PUT", body: JSON.stringify(body), token }),
    },
    scans: {
        upload: (body, token) => apiFetch("/scans/upload", { method: "POST", body: JSON.stringify(body), token }),
        uploadFormData: async (formData, token) => {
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
        diagnose: (body, token) => apiFetch("/scans/diagnose", { method: "POST", body: JSON.stringify(body), token }),
        patch: (id, status, token) => apiFetch(`/scans/${id}`, { method: "PATCH", body: JSON.stringify({ status }), token }),
        getById: (id, token) => apiFetch(`/scans/${id}`, { token }),
        history: (token) => apiFetch("/scans/history", { token }),
    },
    weather: {
        getForecast: (county, lat, lon) => {
            const params = new URLSearchParams();
            if (county) params.append("county", county);
            if (lat !== undefined) params.append("lat", lat.toString());
            if (lon !== undefined) params.append("lon", lon.toString());
            const query = params.toString() ? `?${params.toString()}` : "";
            return apiFetch(`/weather/forecast${query}`);
        },
        getAdvisory: (crop, county) => {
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
        getByCrop: (crop) => apiFetch(`/market-prices/${encodeURIComponent(crop)}`),
    },
    listings: {
        getAll: (params) => {
            const searchParams = new URLSearchParams();
            if (params?.crop) searchParams.append("crop", params.crop);
            if (params?.county) searchParams.append("county", params.county);
            if (params?.type) searchParams.append("type", params.type);
            const query = searchParams.toString() ? `?${searchParams.toString()}` : "";
            return apiFetch(`/listings${query}`);
        },
        getById: (id) => apiFetch(`/listings/${id}`),
        create: (body, token) =>
            apiFetch("/listings", {
                method: "POST",
                body: JSON.stringify(body),
                token,
            }),
        getMyListings: (token) => apiFetch("/listings/mine", { token }),
        updateStatus: (id, status, token) =>
            apiFetch(`/listings/${id}/status`, {
                method: "PATCH",
                body: JSON.stringify({ status }),
                token,
            }),
        delete: (id, token) => apiFetch(`/listings/${id}`, { method: "DELETE", token }),
    },
    health: () => apiFetch("/health"),
};
