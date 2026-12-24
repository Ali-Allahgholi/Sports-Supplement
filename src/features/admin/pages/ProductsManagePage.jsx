import React, { useEffect, useState, useMemo } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import ProductFormModal from "./ProductFormModal";
import {
  getProducts,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../../../api/products.api";
import { formatToman } from "../../../data/products";

export default function ProductsManagePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deletingProduct, setDeletingProduct] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [p, c] = await Promise.all([getProducts(), getCategories()]);
    setProducts(p);
    setCategories(c);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (categoryFilter !== "all" && p.categoryId !== categoryFilter) {
        return false;
      }
      if (stockFilter === "in" && (p.stock ?? 0) <= 0) return false;
      if (stockFilter === "low" && ((p.stock ?? 0) <= 0 || (p.stock ?? 0) > 6))
        return false;
      if (stockFilter === "out" && (p.stock ?? 0) > 0) return false;
      return true;
    });
  }, [products, categoryFilter, stockFilter]);

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setFormOpen(true);
  };

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (editingProduct) {
        const updated = await updateProduct(editingProduct.id, payload);
        setProducts((prev) =>
          prev.map((p) => (p.id === editingProduct.id ? updated : p))
        );
      } else {
        const created = await createProduct(payload);
        setProducts((prev) => [created, ...prev]);
      }
      setFormOpen(false);
      setEditingProduct(null);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProduct) return;
    setDeleting(true);
    try {
      await deleteProduct(deletingProduct.id);
      setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id));
      setDeletingProduct(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "title",
      header: "محصول",
      render: (row) => (
        <div className="flex items-center gap-3 min-w-[210px]">
          <img
            src={row.image || "/whey-card.jpg"}
            alt={Array.isArray(row.title) ? row.title.join(" ") : row.title}
            className="h-11 w-11 rounded-xl border border-[#2B343D] object-cover shrink-0"
          />
          <div className="min-w-0">
            <p className="truncate font-bold text-[#F6EBD3]">
              {Array.isArray(row.title) ? row.title.join(" ") : row.title}
            </p>
            <p className="truncate text-[11px] text-[#8C949C]">
              {row.sku || row.id}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "categoryTitle",
      header: "دسته‌بندی",
      render: (row) => (
        <span className="text-[#F6EBD3]/90">{row.categoryTitle}</span>
      ),
    },
    {
      key: "priceNum",
      header: "قیمت",
      render: (row) => (
        <span className="font-bold text-[#F6EBD3] whitespace-nowrap">
          {formatToman(row.priceNum)}
        </span>
      ),
    },
    {
      key: "stock",
      header: "موجودی",
      render: (row) => (
        <span
          className={`font-semibold ${
            row.stock <= 0
              ? "text-rose-400"
              : row.stock <= 6
                ? "text-amber-300"
                : "text-emerald-400"
          }`}
        >
          {(row.stock ?? 0).toLocaleString("fa-IR")} عدد
        </span>
      ),
    },
    {
      key: "status",
      header: "وضعیت",
      render: (row) => (
        <StatusBadge
          status={
            row.status === "inactive"
              ? "inactive"
              : row.stock <= 0
                ? "out_of_stock"
                : row.stock <= 6
                  ? "low_stock"
                  : "active"
          }
        />
      ),
    },
    {
      key: "actions",
      header: "عملیات",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleOpenEdit(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-[#F6EBD3] transition hover:border-[#F25A2B]/50 hover:text-[#F25A2B]"
            title="ویرایش"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeletingProduct(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-rose-400 transition hover:border-rose-500/50 hover:bg-rose-500/10"
            title="حذف"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <DataTable
        columns={columns}
        rows={filteredProducts}
        loading={loading}
        pageSize={8}
        searchPlaceholder="جستجو بر اساس نام یا SKU..."
        searchFields={["title", "subtitle", "sku", "categoryTitle"]}
        filterSlot={
          <>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2.5 text-xs text-[#F6EBD3] outline-none focus:border-[#F25A2B]/60"
            >
              <option value="all">همه دسته‌بندی‌ها</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.title}
                </option>
              ))}
            </select>

            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2.5 text-xs text-[#F6EBD3] outline-none focus:border-[#F25A2B]/60"
            >
              <option value="all">همه موجودی‌ها</option>
              <option value="in">موجود</option>
              <option value="low">موجودی کم (≤۶)</option>
              <option value="out">ناموجود</option>
            </select>
          </>
        }
        toolbarRight={
          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F25A2B] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-[#F25A2B]/20 transition hover:bg-[#e04d20]"
          >
            <Plus className="h-4 w-4" />
            <span>افزودن محصول جدید</span>
          </button>
        }
      />

      <ProductFormModal
        isOpen={formOpen}
        product={editingProduct}
        categories={categories}
        saving={saving}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSave}
      />

      <ConfirmModal
        isOpen={Boolean(deletingProduct)}
        title="حذف محصول"
        description={`آیا از حذف «${
          deletingProduct
            ? Array.isArray(deletingProduct.title)
              ? deletingProduct.title.join(" ")
              : deletingProduct.title
            : ""
        }» مطمئن هستید؟ این عملیات در داده‌های لوکال قابل بازگشت نیست.`}
        confirmLabel="حذف محصول"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingProduct(null)}
      />
    </div>
  );
}
