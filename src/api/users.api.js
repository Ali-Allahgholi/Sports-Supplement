import {
  USE_MOCK,
  apiRequest,
  loadMockStore,
  saveMockStore,
  mockDelay,
} from "./client";

const USERS_KEY = "asn_admin_users_v1";
const SETTINGS_KEY = "asn_admin_settings_v1";

const seedUsers = () => [
  {
    id: "admin-1",
    name: "علی الله‌قلی",
    phone: "۰۹۱۲۰۰۰۰۰۰۰",
    email: "admin@asnmokamel.ir",
    role: "admin",
    status: "active",
    ordersCount: 0,
    totalSpent: 0,
    joinedAt: "۱۴۰۴/۰۱/۰۱",
  },
  {
    id: "u-101",
    name: "محمدرضا کریمی",
    phone: "۰۹۱۲۳۴۵۶۷۸۹",
    email: "m.karimi@example.com",
    role: "user",
    status: "active",
    ordersCount: 4,
    totalSpent: 18400000,
    joinedAt: "۱۴۰۴/۰۸/۱۲",
  },
  {
    id: "u-102",
    name: "سارا احمدی",
    phone: "۰۹۳۵۱۱۱۲۲۳۳",
    email: "s.ahmadi@example.com",
    role: "user",
    status: "active",
    ordersCount: 3,
    totalSpent: 12100000,
    joinedAt: "۱۴۰۴/۱۰/۰۵",
  },
  {
    id: "u-103",
    name: "امیرحسین نادری",
    phone: "۰۹۱۹۷۶۵۴۳۲۱",
    email: "a.naderi@example.com",
    role: "user",
    status: "active",
    ordersCount: 2,
    totalSpent: 8700000,
    joinedAt: "۱۴۰۵/۰۲/۱۸",
  },
  {
    id: "u-104",
    name: "نگار رضایی",
    phone: "۰۹۱۲۸۸۸۹۹۰۰",
    email: "n.rezaei@example.com",
    role: "user",
    status: "active",
    ordersCount: 5,
    totalSpent: 22900000,
    joinedAt: "۱۴۰۴/۰۶/۲۰",
  },
  {
    id: "u-105",
    name: "پویا صادقی",
    phone: "۰۹۳۶۴۴۴۵۵۶۶",
    email: "p.sadeghi@example.com",
    role: "user",
    status: "blocked",
    ordersCount: 1,
    totalSpent: 4140000,
    joinedAt: "۱۴۰۵/۰۷/۰۳",
  },
];

const seedSettings = () => ({
  storeName: "ASN Mokamel",
  storeTagline: "مرجع تخصصی مکمل‌های ورزشی اورجینال",
  supportPhone: "۰۲۱-۸۸۹۹۰۰۱۱",
  supportEmail: "support@asnmokamel.ir",
  address: "تهران، خیابان ولیعصر، برج فناوری، طبقه ۶",
  freeShippingThreshold: 5000000,
  shippingCost: 95000,
  taxPercent: 0,
  maintenanceMode: false,
  allowGuestCheckout: false,
});

export async function getUsers() {
  if (!USE_MOCK) return apiRequest("/admin/users");
  await mockDelay(130);
  return loadMockStore(USERS_KEY, seedUsers);
}

export async function updateUserRole(id, role) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/users/${id}/role`, {
      method: "PATCH",
      body: JSON.stringify({ role }),
    });
  }
  await mockDelay(140);
  const users = loadMockStore(USERS_KEY, seedUsers);
  let edited = null;
  const updated = users.map((u) => {
    if (u.id === id) {
      edited = { ...u, role };
      return edited;
    }
    return u;
  });
  saveMockStore(USERS_KEY, updated);
  return edited;
}

export async function toggleUserStatus(id) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/users/${id}/status`, { method: "PATCH" });
  }
  await mockDelay(140);
  const users = loadMockStore(USERS_KEY, seedUsers);
  let edited = null;
  const updated = users.map((u) => {
    if (u.id === id) {
      edited = { ...u, status: u.status === "active" ? "blocked" : "active" };
      return edited;
    }
    return u;
  });
  saveMockStore(USERS_KEY, updated);
  return edited;
}

export async function deleteUser(id) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/users/${id}`, { method: "DELETE" });
  }
  await mockDelay(140);
  const users = loadMockStore(USERS_KEY, seedUsers);
  saveMockStore(
    USERS_KEY,
    users.filter((u) => u.id !== id)
  );
  return { deleted: true, id };
}

export async function getSettings() {
  if (!USE_MOCK) return apiRequest("/admin/settings");
  await mockDelay(120);
  return loadMockStore(SETTINGS_KEY, seedSettings);
}

export async function updateSettings(payload) {
  if (!USE_MOCK) {
    return apiRequest("/admin/settings", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }
  await mockDelay(180);
  const current = loadMockStore(SETTINGS_KEY, seedSettings);
  const next = { ...current, ...payload };
  saveMockStore(SETTINGS_KEY, next);
  return next;
}
