// لایه مرکزی ارتباط با بک‌اند (فعلاً حالت Mock فعال است)
// هنگام اتصال به بک‌اند Go کافیست USE_MOCK را false کرده و VITE_API_URL را تنظیم کنید.

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";

const TOKEN_KEY = "asn_auth_token";

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
};

export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
};

export const mockDelay = (ms = 180) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const loadMockStore = (key, fallbackFactory) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore parse errors
  }
  const initial =
    typeof fallbackFactory === "function" ? fallbackFactory() : fallbackFactory;
  saveMockStore(key, initial);
  return initial;
};

export const saveMockStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
};

export const resolveAssetUrl = (path) => {
  if (!path) return "/whey-card.jpg";
  if (/^(https?:|data:|blob:|\/)/.test(path)) return path;
  return `/${path.replace(/^\.\//, "")}`;
};

export const toEnglishDigits = (str) =>
  String(str ?? "").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

export const toPersianDigits = (str) =>
  String(str ?? "").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

export const formatTodayFa = () => {
  try {
    return new Intl.DateTimeFormat("fa-IR").format(new Date());
  } catch {
    return "۱۴۰۵/۱۰/۰۳";
  }
};

export async function apiRequest(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = "خطا در ارتباط با سرور";
    try {
      const errData = await response.json();
      message = errData?.message || errData?.error || message;
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}
