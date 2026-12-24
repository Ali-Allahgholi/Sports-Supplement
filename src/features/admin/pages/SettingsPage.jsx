import React, { useEffect, useState } from "react";
import { Save, Store, Truck, CheckCircle2 } from "lucide-react";
import { getSettings, updateSettings } from "../../../api/users.api";

export default function SettingsPage() {
  const [form, setForm] = useState({
    storeName: "",
    storeTagline: "",
    supportPhone: "",
    supportEmail: "",
    address: "",
    freeShippingThreshold: 5000000,
    shippingCost: 95000,
    taxPercent: 0,
    maintenanceMode: false,
    allowGuestCheckout: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    getSettings().then((data) => {
      setForm(data);
      setLoading(false);
    });
  }, []);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSettings({
        ...form,
        freeShippingThreshold: Number(form.freeShippingThreshold) || 0,
        shippingCost: Number(form.shippingCost) || 0,
        taxPercent: Number(form.taxPercent) || 0,
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#2B343D] bg-[#141B22] px-3.5 py-2.5 text-xs text-[#F6EBD3] placeholder-[#8C949C]/70 outline-none transition focus:border-[#F25A2B]";

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-56 animate-pulse rounded-2xl border border-[#2B343D] bg-[#1C252E]/60" />
        <div className="h-44 animate-pulse rounded-2xl border border-[#2B343D] bg-[#1C252E]/60" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* General info */}
      <div className="rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-[#2B343D] pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F25A2B]/30 bg-[#F25A2B]/15 text-[#F25A2B]">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#F6EBD3]">
              اطلاعات عمومی فروشگاه
            </h2>
            <p className="text-[11px] text-[#8C949C]">
              مشخصات برند و راه‌های ارتباط با پشتیبانی
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              نام فروشگاه
            </label>
            <input
              type="text"
              value={form.storeName}
              onChange={(e) => handleChange("storeName", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              شعار فروشگاه
            </label>
            <input
              type="text"
              value={form.storeTagline}
              onChange={(e) => handleChange("storeTagline", e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              تلفن پشتیبانی
            </label>
            <input
              type="text"
              value={form.supportPhone}
              onChange={(e) => handleChange("supportPhone", e.target.value)}
              dir="ltr"
              className={`${inputClass} text-left`}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              ایمیل پشتیبانی
            </label>
            <input
              type="email"
              value={form.supportEmail}
              onChange={(e) => handleChange("supportEmail", e.target.value)}
              dir="ltr"
              className={`${inputClass} text-left`}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              نشانی دفتر / انبار مرکزی
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* Shipping & checkout */}
      <div className="rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-[#2B343D] pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F25A2B]/30 bg-[#F25A2B]/15 text-[#F25A2B]">
            <Truck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-[#F6EBD3]">
              تنظیمات ارسال و پرداخت
            </h2>
            <p className="text-[11px] text-[#8C949C]">
              هزینه ارسال ثابت، حداقل خرید ارسال رایگان و گزینه‌های سفارش
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              هزینه ارسال (تومان)
            </label>
            <input
              type="number"
              min="0"
              value={form.shippingCost}
              onChange={(e) => handleChange("shippingCost", e.target.value)}
              dir="ltr"
              className={`${inputClass} text-left`}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              حداقل خرید ارسال رایگان (تومان)
            </label>
            <input
              type="number"
              min="0"
              value={form.freeShippingThreshold}
              onChange={(e) =>
                handleChange("freeShippingThreshold", e.target.value)
              }
              dir="ltr"
              className={`${inputClass} text-left`}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#F6EBD3]/90">
              درصد مالیات
            </label>
            <input
              type="number"
              min="0"
              max="100"
              value={form.taxPercent}
              onChange={(e) => handleChange("taxPercent", e.target.value)}
              dir="ltr"
              className={`${inputClass} text-left`}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#2B343D] bg-[#141B22] px-4 py-3">
            <div>
              <p className="text-xs font-bold text-[#F6EBD3]">حالت تعمیر و نگهداری</p>
              <p className="text-[10px] text-[#8C949C]">
                موقتاً فروشگاه را از دسترس مشتریان خارج می‌کند
              </p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(form.maintenanceMode)}
              onChange={(e) =>
                handleChange("maintenanceMode", e.target.checked)
              }
              className="h-4 w-4 accent-[#F25A2B]"
            />
          </label>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#2B343D] bg-[#141B22] px-4 py-3">
            <div>
              <p className="text-xs font-bold text-[#F6EBD3]">
                امکان خرید مهمان
              </p>
              <p className="text-[10px] text-[#8C949C]">
                اجازه ثبت سفارش بدون ورود به حساب کاربری
              </p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(form.allowGuestCheckout)}
              onChange={(e) =>
                handleChange("allowGuestCheckout", e.target.checked)
              }
              className="h-4 w-4 accent-[#F25A2B]"
            />
          </label>
        </div>
      </div>

      {/* Save bar */}
      <div className="flex items-center justify-between gap-4">
        <div>
          {savedNotice && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              تنظیمات با موفقیت ذخیره شد
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F25A2B] px-6 py-3 text-xs font-extrabold text-white shadow-lg shadow-[#F25A2B]/25 transition hover:bg-[#e04d20] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}</span>
        </button>
      </div>
    </form>
  );
}
