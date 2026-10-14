"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
exports.apiFetch = apiFetch;
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";
async function apiFetch(endpoint, options = {}) {
    const { token, headers, ...rest } = options;
    const authHeaders = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
    };
    const url = `${API_BASE}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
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
            const url = `${API_BASE}/scans/upload`;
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
    health: () => apiFetch("/health"),
};
