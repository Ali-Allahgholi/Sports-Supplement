import { productRows, formatToman } from "../data/products";
import {
  USE_MOCK,
  apiRequest,
  loadMockStore,
  saveMockStore,
  mockDelay,
  resolveAssetUrl,
} from "./client";

const PRODUCTS_KEY = "asn_admin_products_v1";
const CATEGORIES_KEY = "asn_admin_categories_v1";

const seedCategories = () =>
  productRows.map((row, idx) => ({
    id: row.id,
    title: row.title,
    tagline: row.tagline,
    status: "active",
    sortOrder: idx + 1,
  }));

const seedProducts = () => {
  const result = [];
  productRows.forEach((row) => {
    const combined = [...(row.items || []), ...(row.extraItems || [])];
    combined.forEach((item, index) => {
      const stockSeed = ((index * 7 + row.id.length * 3) % 42) + 0;
      const stock = index === 4 ? 0 : stockSeed < 4 ? stockSeed + 2 : stockSeed;
      result.push({
        ...item,
        categoryId: row.id,
        categoryTitle: row.title,
        image: resolveAssetUrl(item.image),
        stock,
        sku: `ASN-${row.id.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(2, "0")}`,
        status: stock === 0 ? "out_of_stock" : "active",
        featured: index < 2,
      });
    });
  });
  return result;
};

const normalizeProduct = (payload, existing = {}) => {
  const priceNum = Number(payload.priceNum ?? existing.priceNum ?? 0);
  const stock = Number(payload.stock ?? existing.stock ?? 0);
  const titleArr = Array.isArray(payload.title)
    ? payload.title
    : String(payload.title || "")
        .trim()
        .split(/\s+/)
        .reduce(
          (acc, word, i, arr) => {
            if (arr.length === 1) return [word, ""];
            const mid = Math.ceil(arr.length / 2);
            if (i < mid) acc[0] = `${acc[0]} ${word}`.trim();
            else acc[1] = `${acc[1]} ${word}`.trim();
            return acc;
          },
          ["", ""]
        );

  return {
    ...existing,
    ...payload,
    id: payload.id || existing.id || `prod-${Date.now()}`,
    title: titleArr,
    priceNum,
    price: formatToman(priceNum),
    stock,
    image: resolveAssetUrl(payload.image || existing.image),
    status:
      payload.status === "inactive"
        ? "inactive"
        : stock <= 0
          ? "out_of_stock"
          : "active",
    tags: Array.isArray(payload.tags) ? payload.tags : existing.tags || [],
    nutrition: Array.isArray(payload.nutrition)
      ? payload.nutrition
      : existing.nutrition || [],
    sizes: Array.isArray(payload.sizes) ? payload.sizes : existing.sizes || [],
  };
};

// --- Categories ---
export async function getCategories() {
  if (!USE_MOCK) return apiRequest("/categories");
  await mockDelay(120);
  return loadMockStore(CATEGORIES_KEY, seedCategories);
}

export async function createCategory(payload) {
  if (!USE_MOCK) {
    return apiRequest("/admin/categories", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }
  await mockDelay(150);
  const categories = loadMockStore(CATEGORIES_KEY, seedCategories);
  const id =
    (payload.id || payload.title || `cat-${Date.now()}`)
      .toString()
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, "-")
      .replace(/^-|-$/g, "") || `cat-${Date.now()}`;

  const newCat = {
    id,
    title: String(payload.title || "").trim(),
    tagline: String(payload.tagline || "").trim(),
    status: payload.status || "active",
    sortOrder: Number(payload.sortOrder || categories.length + 1),
  };
  const updated = [...categories, newCat];
  saveMockStore(CATEGORIES_KEY, updated);
  return newCat;
}

export async function updateCategory(id, payload) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/categories/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  }
  await mockDelay(150);
  const categories = loadMockStore(CATEGORIES_KEY, seedCategories);
  let edited = null;
  const updated = categories.map((cat) => {
    if (cat.id === id) {
      edited = { ...cat, ...payload, id };
      return edited;
    }
    return cat;
  });
  saveMockStore(CATEGORIES_KEY, updated);
  return edited;
}

export async function deleteCategory(id) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/categories/${id}`, { method: "DELETE" });
  }
  await mockDelay(150);
  const categories = loadMockStore(CATEGORIES_KEY, seedCategories);
  saveMockStore(
    CATEGORIES_KEY,
    categories.filter((cat) => cat.id !== id)
  );
  return { deleted: true, id };
}

// --- Products ---
const decorateProduct = (p) =>
  p
    ? {
        ...p,
        price: p.price || formatToman(p.priceNum),
        image: resolveAssetUrl(p.image),
      }
    : p;

export async function getProducts() {
  if (!USE_MOCK) {
    const list = await apiRequest("/products");
    return Array.isArray(list) ? list.map(decorateProduct) : [];
  }
  await mockDelay(140);
  return loadMockStore(PRODUCTS_KEY, seedProducts);
}

export async function getProductById(id) {
  if (!USE_MOCK) {
    const p = await apiRequest(`/products/${id}`);
    return decorateProduct(p);
  }
  await mockDelay(100);
  const products = loadMockStore(PRODUCTS_KEY, seedProducts);
  return products.find((p) => p.id === id) || null;
}

export async function createProduct(payload) {
  if (!USE_MOCK) {
    const created = await apiRequest("/admin/products", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return decorateProduct(created);
  }
  await mockDelay(180);
  const products = loadMockStore(PRODUCTS_KEY, seedProducts);
  const categories = loadMockStore(CATEGORIES_KEY, seedCategories);
  const cat = categories.find((c) => c.id === payload.categoryId);
  const created = normalizeProduct({
    ...payload,
    categoryTitle: cat?.title || payload.categoryTitle || "دسته‌بندی نشده",
    sku:
      payload.sku ||
      `ASN-${String(payload.categoryId || "GEN").slice(0, 3).toUpperCase()}-${String(products.length + 1).padStart(2, "0")}`,
  });
  const updated = [created, ...products];
  saveMockStore(PRODUCTS_KEY, updated);
  return created;
}

export async function updateProduct(id, payload) {
  if (!USE_MOCK) {
    const updated = await apiRequest(`/admin/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    return decorateProduct(updated);
  }
  await mockDelay(180);
  const products = loadMockStore(PRODUCTS_KEY, seedProducts);
  const categories = loadMockStore(CATEGORIES_KEY, seedCategories);
  const cat = categories.find((c) => c.id === payload.categoryId);
  let edited = null;
  const updated = products.map((p) => {
    if (p.id === id) {
      edited = normalizeProduct(
        {
          ...payload,
          id,
          categoryTitle: cat?.title || p.categoryTitle,
        },
        p
      );
      return edited;
    }
    return p;
  });
  saveMockStore(PRODUCTS_KEY, updated);
  return edited;
}

export async function deleteProduct(id) {
  if (!USE_MOCK) {
    return apiRequest(`/admin/products/${id}`, { method: "DELETE" });
  }
  await mockDelay(150);
  const products = loadMockStore(PRODUCTS_KEY, seedProducts);
  saveMockStore(
    PRODUCTS_KEY,
    products.filter((p) => p.id !== id)
  );
  return { deleted: true, id };
}
