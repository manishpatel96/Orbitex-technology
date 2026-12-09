import axios from "axios";

const DEFAULT_PROD_API_URL = "https://orbitex-technology.onrender.com";

export function resolveApiBaseUrl() {
  const configured = String(import.meta.env.VITE_API_URL || "")
    .trim()
    .replace(/\/+$/, "");
  if (configured) return configured;

  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host && host !== "localhost" && host !== "127.0.0.1") {
      return DEFAULT_PROD_API_URL;
    }
  }

  return "";
}

export const API_BASE_URL = resolveApiBaseUrl();

export function resolveUploadUrl(url) {
  if (!url || typeof url !== "string") return url;
  if (url.startsWith("/uploads/") && API_BASE_URL) {
    return `${API_BASE_URL}${url}`;
  }
  return url;
}

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
