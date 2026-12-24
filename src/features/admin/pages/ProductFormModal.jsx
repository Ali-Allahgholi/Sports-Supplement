import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, Save, Image as ImageIcon } from "lucide-react";

const IMAGE_PRESETS = [
  { label: "کارت کراتین", value: "/creatine-card.jpg" },
  { label: "کارت پروتئین وی", value: "/whey-card.jpg" },
  { label: "کارت پمپ نارنجی", value: "/creatine-orange.jpg" },
];

const emptyForm = (categories) => ({
  title: "",
  subtitle: "",
  categoryId: categories[0]?.id || "creatine",
  priceNum: "",
  stock: "20",
  sku: "",
  image: "/whey-card.jpg",
  servingSize: "",
  servingsCount: "",
  desc: "",
  ingredients: "",
  tagsText: "",
  status: "active",
  sizes: [{ label: "۵۰۰ گرم", servings: 50, multiplier: 1 }],
  nutrition: [{ label: "پروتئین", value: "۲۵ گرم", sub: "۵۰٪ نیاز روزانه" }],
});

export default function ProductFormModal({
  isOpen,
  product = null,
  categories = [],
  saving = false,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(() => emptyForm(categories));
  const [activeTab, setActiveTab] = useState("basic"); // 'basic' | 'sizes' | 'nutrition'

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab("basic");
    if (product) {
      setForm({
        title: Array.isArray(product.title)
          ? product.title.join(" ").trim()
          : product.title || "",
        subtitle: product.subtitle || "",
        categoryId: product.categoryId || categories[0]?.id || "creatine",
        priceNum: String(product.priceNum ?? ""),
        stock: String(product.stock ?? 0),
        sku: product.sku || "",
        image: product.image || "/whey-card.jpg",
        servingSize: product.servingSize || "",
        servingsCount: String(product.servingsCount ?? ""),
        desc: product.desc || "",
        ingredients: product.ingredients || "",
        tagsText: Array.isArray(product.tags) ? product.tags.join("، ") : "",
        status: product.status === "inactive" ? "inactive" : "active",
        sizes:
          Array.isArray(product.sizes) && product.sizes.length > 0
            ? product.sizes.map((s) => ({ ...s }))
            : [{ label: "استاندارد", servings: 30, multiplier: 1 }],
        nutrition:
          Array.isArray(product.nutrition) && product.nutrition.length > 0
            ? product.nutrition.map((n) => ({ ...n }))
            : [],
      });
    } else {
      setForm(emptyForm(categories));
    }
  }, [isOpen, product, categories]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSizeChange = (idx, key, value) => {
    setForm((prev) => {
      const next = [...prev.sizes];
      next[idx] = { ...next[idx], [key]: value };
      return { ...prev, sizes: next };
    });
  };

  const addSize = () => {
    setForm((prev) => ({
      ...prev,
      sizes: [...prev.sizes, { label: "", servings: 30, multiplier: 1 }],
    }));
  };

  const removeSize = (idx) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== idx),
    }));
  };

  const handleNutritionChange = (idx, key, value) => {
    setForm((prev) => {
      const next = [...prev.nutrition];
      next[idx] = { ...next[idx], [key]: value };
      return { ...prev, nutrition: next };
    });
  };

  const addNutrition = () => {
    setForm((prev) => ({
      ...prev,
      nutrition: [...prev.nutrition, { label: "", value: "", sub: "" }],
    }));
  };

  const removeNutrition = (idx) => {
    setForm((prev) => ({
      ...prev,
      nutrition: prev.nutrition.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const tags = form.tagsText
      .split(/[،,]/)
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      subtitle: form.subtitle.trim(),
      categoryId: form.categoryId,
      priceNum: Number(form.priceNum) || 0,
      stock: Number(form.stock) || 0,
      sku: form.sku.trim(),
      image: form.image.trim() || "/whey-card.jpg",
      servingSize: form.servingSize.trim(),
      servingsCount: Number(form.servingsCount) || 0,
      desc: form.desc.trim(),
      ingredients: form.ingredients.trim(),
      tags,
      status: form.status,
      sizes: form.sizes
        .filter((s) => s.label.trim())
        .map((s) => ({
          label: s.label.trim(),
          servings: Number(s.servings) || 0,
          multiplier: Number(s.multiplier) || 1,
        })),
      nutrition: form.nutrition
        .filter((n) => n.label.trim() && n.value.trim())
        .map((n) => ({
          label: n.label.trim(),
          value: n.value.trim(),
          sub: n.sub.trim(),
        })),
    };

    onSubmit?.(payload);
  };

  const inputClass =
    "w-full rounded-xl border border-[#2B343D] bg-[#141B22] px-3.5 py-2.5 text-xs text-[#F6EBD3] placeholder-[#8C949C]/70 outline-none transition focus:border-[#F25A2B]";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          dir="rtl"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !saving && onClose?.()}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B343D] px-6 py-4">
              <div>
                <h2 className="text-base font-extrabold text-[#F6EBD3]">
                  {product ? "ویرایش محصول" : "افزودن محصول جدید"}
                </h2>
                <p className="mt-0.5 text-[11px] text-[#8C949C]">
                  مشخصات اصلی، سایزها، تصویر و جدول ارزش غذایی محصول
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="rounded-xl p-2 text-[#8C949C] transition hover:bg-[#2B343D] hover:text-[#F6EBD3]"
                aria-label="بستن"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-[#2B343D] bg-[#161D25]/60 px-6 py-2.5">
              {[
                { id: "basic", label: "اطلاعات اصلی و تصویر" },
                { id: "sizes", label: `سایزها (${form.sizes.length.toLocaleString("fa-IR")})` },
                {
                  id: "nutrition",
                  label: `ارزش غذایی (${form.nutrition.length.toLocaleString("fa-IR")})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeTab === tab.id
                      ? "bg-[#F25A2B]/20 text-[#F25A2B] border border-[#F25A2B]/35"
                      : "text-[#8C949C] border border-transparent hover:text-[#F6EBD3]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Form body */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-1 flex-col overflow-hidden"
            >
              <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                {activeTab === "basic" && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          نام محصول *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.title}
                          onChange={(e) => updateField("title", e.target.value)}
                          placeholder="مثلاً: وی ایزوله ۲۰۰۰"
                          className={inputClass}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          زیرعنوان کوتاه
                        </label>
                        <input
                          type="text"
                          value={form.subtitle}
                          onChange={(e) =>
                            updateField("subtitle", e.target.value)
                          }
                          placeholder="مثلاً: ایزوله خالص میکروفیلتر سرد"
                          className={inputClass}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          دسته‌بندی *
                        </label>
                        <select
                          value={form.categoryId}
                          onChange={(e) =>
                            updateField("categoryId", e.target.value)
                          }
                          className={inputClass}
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          قیمت (تومان) *
                        </label>
                        <input
                          type="number"
                          min="0"
                          required
                          value={form.priceNum}
                          onChange={(e) =>
                            updateField("priceNum", e.target.value)
                          }
                          placeholder="2400000"
                          dir="ltr"
                          className={`${inputClass} text-left`}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          موجودی انبار *
                        </label>
                        <input
                          type="number"
                          min="0"
                          required
                          value={form.stock}
                          onChange={(e) => updateField("stock", e.target.value)}
                          dir="ltr"
                          className={`${inputClass} text-left`}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          کد محصول (SKU)
                        </label>
                        <input
                          type="text"
                          value={form.sku}
                          onChange={(e) => updateField("sku", e.target.value)}
                          placeholder="ASN-WHE-01"
                          dir="ltr"
                          className={`${inputClass} text-left font-mono`}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          اندازه هر سروینگ
                        </label>
                        <input
                          type="text"
                          value={form.servingSize}
                          onChange={(e) =>
                            updateField("servingSize", e.target.value)
                          }
                          placeholder="مثلاً: ۳۰ گرم"
                          className={inputClass}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#F6EBD3]/90">
                          وضعیت نمایش
                        </label>
                        <select
                          value={form.status}
                          onChange={(e) =>
                            updateField("status", e.target.value)
                          }
                          className={inputClass}
                        >
                          <option value="active">فعال در فروشگاه</option>
                          <option value="inactive">پیش‌نویس / غیرفعال</option>
                        </select>
                      </div>
                    </div>

                    {/* Image selection */}
                    <div className="space-y-2 rounded-2xl border border-[#2B343D] bg-[#161D25]/60 p-4">
                      <label className="flex items-center gap-2 text-xs font-semibold text-[#F6EBD3]/90">
                        <ImageIcon className="h-4 w-4 text-[#F25A2B]" />
                        <span>تصویر محصول</span>
                      </label>
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <img
                          src={form.image || "/whey-card.jpg"}
                          alt="پیش‌نمایش"
                          className="h-20 w-20 rounded-xl border border-[#2B343D] object-cover shrink-0"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap gap-2">
                            {IMAGE_PRESETS.map((preset) => (
                              <button
                                key={preset.value}
                                type="button"
                                onClick={() =>
                                  updateField("image", preset.value)
                                }
                                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition ${
                                  form.image === preset.value
                                    ? "border-[#F25A2B] bg-[#F25A2B]/15 text-[#F25A2B]"
                                    : "border-[#2B343D] bg-[#1C252E] text-[#8C949C] hover:text-[#F6EBD3]"
                                }`}
                              >
                                {preset.label}
                              </button>
                            ))}
                          </div>
                          <input
                            type="text"
                            value={form.image}
                            onChange={(e) =>
                              updateField("image", e.target.value)
                            }
                            placeholder="/whey-card.jpg یا آدرس تصویر"
                            dir="ltr"
                            className={`${inputClass} text-left`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#F6EBD3]/90">
                        برچسب‌ها (با ویرگول جدا کنید)
                      </label>
                      <input
                        type="text"
                        value={form.tagsText}
                        onChange={(e) =>
                          updateField("tagsText", e.target.value)
                        }
                        placeholder="۲۷ گرم پروتئین، ۶۵ سروینگ، بدون قند"
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#F6EBD3]/90">
                        توضیحات محصول
                      </label>
                      <textarea
                        rows={3}
                        value={form.desc}
                        onChange={(e) => updateField("desc", e.target.value)}
                        placeholder="معرفی تخصصی و ویژگی‌های کلیدی محصول..."
                        className={inputClass}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#F6EBD3]/90">
                        ترکیبات (Ingredients)
                      </label>
                      <textarea
                        rows={2}
                        value={form.ingredients}
                        onChange={(e) =>
                          updateField("ingredients", e.target.value)
                        }
                        placeholder="لیست ترکیبات تشکیل‌دهنده..."
                        className={inputClass}
                      />
                    </div>
                  </>
                )}

                {activeTab === "sizes" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-[#8C949C]">
                        سایزها و ضریب قیمت نسبت به قیمت پایه را تعریف کنید.
                      </p>
                      <button
                        type="button"
                        onClick={addSize}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#F25A2B]/40 bg-[#F25A2B]/15 px-3 py-1.5 text-xs font-bold text-[#F25A2B] hover:bg-[#F25A2B] hover:text-white transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>افزودن سایز</span>
                      </button>
                    </div>
                    {form.sizes.map((size, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 gap-3 rounded-xl border border-[#2B343D] bg-[#161D25]/60 p-3 sm:grid-cols-12 sm:items-end"
                      >
                        <div className="sm:col-span-5 space-y-1">
                          <label className="text-[11px] text-[#8C949C]">
                            عنوان سایز
                          </label>
                          <input
                            type="text"
                            value={size.label}
                            onChange={(e) =>
                              handleSizeChange(idx, "label", e.target.value)
                            }
                            placeholder="مثلاً: ۵۰۰ گرم"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-3 space-y-1">
                          <label className="text-[11px] text-[#8C949C]">
                            تعداد سروینگ
                          </label>
                          <input
                            type="number"
                            value={size.servings}
                            onChange={(e) =>
                              handleSizeChange(idx, "servings", e.target.value)
                            }
                            dir="ltr"
                            className={`${inputClass} text-left`}
                          />
                        </div>
                        <div className="sm:col-span-3 space-y-1">
                          <label className="text-[11px] text-[#8C949C]">
                            ضریب قیمت
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            value={size.multiplier}
                            onChange={(e) =>
                              handleSizeChange(
                                idx,
                                "multiplier",
                                e.target.value
                              )
                            }
                            dir="ltr"
                            className={`${inputClass} text-left`}
                          />
                        </div>
                        <div className="sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => removeSize(idx)}
                            className="rounded-lg p-2 text-rose-400 transition hover:bg-rose-500/15"
                            aria-label="حذف سایز"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "nutrition" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-[#8C949C]">
                        ردیف‌های جدول ارزش غذایی نمایش‌داده‌شده در صفحه محصول
                      </p>
                      <button
                        type="button"
                        onClick={addNutrition}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#F25A2B]/40 bg-[#F25A2B]/15 px-3 py-1.5 text-xs font-bold text-[#F25A2B] hover:bg-[#F25A2B] hover:text-white transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>افزودن ردیف</span>
                      </button>
                    </div>
                    {form.nutrition.map((row, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 gap-3 rounded-xl border border-[#2B343D] bg-[#161D25]/60 p-3 sm:grid-cols-12 sm:items-end"
                      >
                        <div className="sm:col-span-4 space-y-1">
                          <label className="text-[11px] text-[#8C949C]">
                            عنوان
                          </label>
                          <input
                            type="text"
                            value={row.label}
                            onChange={(e) =>
                              handleNutritionChange(
                                idx,
                                "label",
                                e.target.value
                              )
                            }
                            placeholder="پروتئین"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-3 space-y-1">
                          <label className="text-[11px] text-[#8C949C]">
                            مقدار
                          </label>
                          <input
                            type="text"
                            value={row.value}
                            onChange={(e) =>
                              handleNutritionChange(
                                idx,
                                "value",
                                e.target.value
                              )
                            }
                            placeholder="۲۷ گرم"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-4 space-y-1">
                          <label className="text-[11px] text-[#8C949C]">
                            توضیح کوتاه
                          </label>
                          <input
                            type="text"
                            value={row.sub}
                            onChange={(e) =>
                              handleNutritionChange(idx, "sub", e.target.value)
                            }
                            placeholder="۵۴٪ نیاز روزانه"
                            className={inputClass}
                          />
                        </div>
                        <div className="sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => removeNutrition(idx)}
                            className="rounded-lg p-2 text-rose-400 transition hover:bg-rose-500/15"
                            aria-label="حذف ردیف"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-2.5 border-t border-[#2B343D] bg-[#141B22] px-6 py-4">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={saving}
                  className="rounded-xl border border-[#2B343D] bg-[#1C252E] px-4 py-2.5 text-xs font-semibold text-[#F6EBD3] transition hover:bg-[#2B343D]"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F25A2B] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#e04d20] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  <span>
                    {saving
                      ? "در حال ذخیره..."
                      : product
                        ? "ذخیره تغییرات"
                        : "ثبت محصول"}
                  </span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
