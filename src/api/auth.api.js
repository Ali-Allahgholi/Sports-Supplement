import {
  USE_MOCK,
  apiRequest,
  mockDelay,
  setToken,
  toEnglishDigits,
  formatTodayFa,
} from "./client";

const USER_KEY = "asn_user";
const ADMIN_EMAIL = "admin@asnmokamel.ir";
const ADMIN_PHONE = "09120000000";
const ADMIN_PASS = "admin123";

export const DEMO_ADMIN_CREDENTIALS = {
  identifier: ADMIN_EMAIL,
  phone: ADMIN_PHONE,
  password: ADMIN_PASS,
};

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const persistUser = (user) => {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  } catch {
    // ignore storage errors
  }
};

export async function login(payload) {
  if (!USE_MOCK) {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (data?.token) setToken(data.token);
    return data.user;
  }

  await mockDelay(150);
  const user = {
    id: payload.id || `u-${Date.now()}`,
    name: payload.name || "کاربر ASN",
    phone: payload.phone || "",
    email: payload.email || "",
    address: payload.address || "",
    role: payload.role || "user",
    joinedAt: payload.joinedAt || formatTodayFa(),
  };
  persistUser(user);
  return user;
}

export async function adminLogin({ identifier, password }) {
  if (!USE_MOCK) {
    const data = await apiRequest("/auth/admin/login", {
      method: "POST",
      body: JSON.stringify({ identifier, password }),
    });
    if (data?.token) setToken(data.token);
    if (data?.user?.role !== "admin") {
      throw new Error("این حساب دسترسی مدیریت ندارد.");
    }
    persistUser(data.user);
    return data.user;
  }

  await mockDelay(280);
  const normalizedId = toEnglishDigits(String(identifier || "").trim())
    .toLowerCase()
    .replace(/\s+/g, "");
  const normalizedPass = String(password || "").trim();

  const isValidId =
    normalizedId === ADMIN_EMAIL ||
    normalizedId === ADMIN_PHONE ||
    normalizedId === "admin";

  if (!isValidId || normalizedPass !== ADMIN_PASS) {
    throw new Error(
      "نام کاربری یا رمز عبور اشتباه است. (دمو: admin@asnmokamel.ir / admin123)"
    );
  }

  const adminUser = {
    id: "admin-1",
    name: "علی الله‌قلی",
    phone: "۰۹۱۲۰۰۰۰۰۰۰",
    email: ADMIN_EMAIL,
    role: "admin",
    title: "مدیر ارشد فروشگاه",
    joinedAt: "۱۴۰۴/۰۱/۰۱",
  };
  setToken("mock-admin-jwt-token");
  persistUser(adminUser);
  return adminUser;
}

export async function getCurrentUser() {
  if (!USE_MOCK) {
    return apiRequest("/auth/me");
  }
  await mockDelay(80);
  return getStoredUser();
}

export async function logout() {
  if (!USE_MOCK) {
    try {
      await apiRequest("/auth/logout", { method: "POST" });
    } catch {
      // ignore logout network error
    }
  }
  setToken("");
  persistUser(null);
}
