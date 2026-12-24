import React, { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, X, Save, FolderTree } from "lucide-react";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import {
  getCategories,
  getProducts,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../../api/products.api";

export default function CategoriesManagePage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    id: "",
    title: "",
    tagline: "",
    status: "active",
    sortOrder: 1,
  });
  const [saving, setSaving] = useState(false);

  const [deletingCat, setDeletingCat] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    Promise.all([getCategories(), getProducts()]).then(([c, p]) => {
      setCategories(c);
      setProducts(p);
      setLoading(false);
    });
  }, []);

  const productCountByCat = useMemo(() => {
    const map = {};
    products.forEach((p) => {
      map[p.categoryId] = (map[p.categoryId] || 0) + 1;
    });
    return map;
  }, [products]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      id: "",
      title: "",
      tagline: "",
      status: "active",
      sortOrder: categories.length + 1,
    });
    setModalOpen(true);
  };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({
      id: cat.id,
      title: cat.title || "",
      tagline: cat.tagline || "",
      status: cat.status || "active",
      sortOrder: cat.sortOrder || 1,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        const updated = await updateCategory(editing.id, form);
        setCategories((prev) =>
          prev.map((c) => (c.id === editing.id ? updated : c))
        );
      } else {
        const created = await createCategory(form);
        setCategories((prev) => [...prev, created]);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingCat) return;
    setDeleting(true);
    try {
      await deleteCategory(deletingCat.id);
      setCategories((prev) => prev.filter((c) => c.id !== deletingCat.id));
      setDeletingCat(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "title",
      header: "نام دسته‌بندی",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F25A2B]/30 bg-[#F25A2B]/10 text-[#F25A2B]">
            <FolderTree className="h-4 w-4" />
          </div>
          <div>
            <p className="font-bold text-[#F6EBD3]">{row.title}</p>
            <p className="font-mono text-[10px] text-[#8C949C]">{row.id}</p>
          </div>
        </div>
      ),
    },
    {
      key: "tagline",
      header: "توضیح کوتاه",
      render: (row) => (
        <span className="line-clamp-1 max-w-xs text-[#8C949C]">
          {row.tagline || "-"}
        </span>
      ),
    },
    {
      key: "productsCount",
      header: "تعداد محصول",
      render: (row) => (
        <span className="font-bold text-[#F6EBD3]">
          {(productCountByCat[row.id] || 0).toLocaleString("fa-IR")} کالا
        </span>
      ),
    },
    {
      key: "sortOrder",
      header: "ترتیب",
      render: (row) => (
        <span className="text-[#8C949C]">
          {(row.sortOrder ?? 1).toLocaleString("fa-IR")}
        </span>
      ),
    },
    {
      key: "status",
      header: "وضعیت",
      render: (row) => <StatusBadge status={row.status || "active"} />,
    },
    {
      key: "actions",
      header: "عملیات",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => openEdit(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-[#F6EBD3] transition hover:border-[#F25A2B]/50 hover:text-[#F25A2B]"
            title="ویرایش"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setDeletingCat(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-rose-400 transition hover:border-rose-500/50 hover:bg-rose-500/10"
            title="حذف"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-[#2B343D] bg-[#141B22] px-3.5 py-2.5 text-xs text-[#F6EBD3] placeholder-[#8C949C]/70 outline-none transition focus:border-[#F25A2B]";

  return (
    <div className="space-y-5">
      <DataTable
        columns={columns}
        rows={categories}
        loading={loading}
        searchPlaceholder="جستجوی دسته‌بندی..."
        searchFields={["title", "id", "tagline"]}
        toolbarRight={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F25A2B] px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-[#F25A2B]/20 transition hover:bg-[#e04d20]"
          >
            <Plus className="h-4 w-4" />
            <span>افزودن دسته‌بندی</span>
          </button>
        }
      />

      {/* Category Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            dir="rtl"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !saving && setModalOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-lg rounded-3xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-[#2B343D] px-6 py-4">
                <h2 className="text-base font-extrabold text-[#F6EBD3]">
                  {editing ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی جدید"}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-[#8C949C] hover:bg-[#2B343D] hover:text-[#F6EBD3]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4 p-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F6EBD3]/90">
                    نام دسته‌بندی *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, title: e.target.value }))
                    }
                    placeholder="مثلاً: سری ویتامین و سلامت"
                    className={inputClass}
                  />
                </div>

                {!editing && (
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#F6EBD3]/90">
                      شناسه انگلیسی (Slug)
                    </label>
                    <input
                      type="text"
                      value={form.id}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, id: e.target.value }))
                      }
                      placeholder="vitamins"
                      dir="ltr"
                      className={`${inputClass} text-left font-mono`}
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F6EBD3]/90">
                    توضیح کوتاه (Tagline)
                  </label>
                  <textarea
                    rows={2}
                    value={form.tagline}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, tagline: e.target.value }))
                    }
                    placeholder="معرفی کوتاه این گروه از محصولات..."
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#F6EBD3]/90">
                      ترتیب نمایش
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={form.sortOrder}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          sortOrder: Number(e.target.value) || 1,
                        }))
                      }
                      dir="ltr"
                      className={`${inputClass} text-left`}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#F6EBD3]/90">
                      وضعیت
                    </label>
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, status: e.target.value }))
                      }
                      className={inputClass}
                    >
                      <option value="active">فعال</option>
                      <option value="inactive">غیرفعال</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-xl border border-[#2B343D] bg-[#161D25] px-4 py-2 text-xs font-semibold text-[#F6EBD3] hover:bg-[#2B343D]"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F25A2B] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#e04d20] disabled:opacity-60"
                  >
                    <Save className="h-4 w-4" />
                    <span>{saving ? "در حال ذخیره..." : "ذخیره"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={Boolean(deletingCat)}
        title="حذف دسته‌بندی"
        description={`آیا از حذف دسته‌بندی «${deletingCat?.title || ""}» مطمئن هستید؟`}
        confirmLabel="حذف"
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeletingCat(null)}
      />
    </div>
  );
}
