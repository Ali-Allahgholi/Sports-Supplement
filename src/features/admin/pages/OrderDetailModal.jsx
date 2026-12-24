import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Phone, User, CreditCard, Save, Truck } from "lucide-react";
import StatusBadge, { ORDER_STATUS_OPTIONS } from "../components/StatusBadge";
import { formatToman } from "../../../data/products";

export default function OrderDetailModal({
  isOpen,
  order,
  saving = false,
  onClose,
  onUpdateStatus,
}) {
  const [status, setStatus] = useState("pending");
  const [trackingCode, setTrackingCode] = useState("");

  useEffect(() => {
    if (order) {
      setStatus(order.status || "pending");
      setTrackingCode(order.trackingCode || "");
    }
  }, [order]);

  const handleSave = () => {
    if (!order) return;
    onUpdateStatus?.(order.id, status, trackingCode.trim());
  };

  return (
    <AnimatePresence>
      {isOpen && order && (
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
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#2B343D] px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-[#F6EBD3]">
                    جزئیات سفارش{" "}
                    <span className="font-mono text-[#F25A2B]">{order.id}</span>
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#8C949C]">
                    ثبت‌شده در تاریخ {order.date}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="rounded-xl p-2 text-[#8C949C] hover:bg-[#2B343D] hover:text-[#F6EBD3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Customer info */}
              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#2B343D] bg-[#161D25]/60 p-4 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2.5">
                  <User className="h-4 w-4 text-[#F25A2B] shrink-0" />
                  <span className="text-[#8C949C]">مشتری:</span>
                  <span className="font-bold text-[#F6EBD3]">
                    {order.customerName}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#F25A2B] shrink-0" />
                  <span className="text-[#8C949C]">تلفن:</span>
                  <span className="font-semibold text-[#F6EBD3]">
                    {order.phone}
                  </span>
                </div>
                <div className="flex items-center gap-2.5 sm:col-span-2">
                  <CreditCard className="h-4 w-4 text-[#F25A2B] shrink-0" />
                  <span className="text-[#8C949C]">روش پرداخت:</span>
                  <span className="font-semibold text-[#F6EBD3]">
                    {order.paymentMethod}
                  </span>
                </div>
                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#F25A2B] shrink-0" />
                  <span className="text-[#8C949C] shrink-0">آدرس:</span>
                  <span className="leading-relaxed text-[#F6EBD3]">
                    {order.address}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-[#F6EBD3]">
                  اقلام سفارش
                </h3>
                <div className="overflow-hidden rounded-2xl border border-[#2B343D] bg-[#141B22]">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="border-b border-[#2B343D] bg-[#161D25]/70 text-[#8C949C]">
                        <th className="px-4 py-2.5 font-semibold">محصول</th>
                        <th className="px-4 py-2.5 font-semibold">سایز</th>
                        <th className="px-4 py-2.5 font-semibold">تعداد</th>
                        <th className="px-4 py-2.5 font-semibold">مبلغ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2B343D]/60">
                      {(order.items || []).map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 font-semibold text-[#F6EBD3]">
                            {item.title}
                          </td>
                          <td className="px-4 py-3 text-[#8C949C]">
                            {item.size || "-"}
                          </td>
                          <td className="px-4 py-3 text-[#F6EBD3]">
                            {(item.quantity || 1).toLocaleString("fa-IR")}
                          </td>
                          <td className="px-4 py-3 font-semibold text-[#F6EBD3]">
                            {formatToman(
                              (item.priceNum || 0) * (item.quantity || 1)
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="flex items-center justify-between border-t border-[#2B343D] bg-[#161D25]/80 px-4 py-3 text-xs">
                    <span className="font-semibold text-[#8C949C]">
                      مبلغ قابل پرداخت:
                    </span>
                    <span className="text-sm font-extrabold text-[#F25A2B]">
                      {formatToman(order.totalNum)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Status update */}
              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#2B343D] bg-[#161D25]/60 p-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#F6EBD3]/90">
                    تغییر وضعیت سفارش
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2.5 text-xs text-[#F6EBD3] outline-none focus:border-[#F25A2B]"
                  >
                    {ORDER_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-[#F6EBD3]/90">
                    <Truck className="h-3.5 w-3.5 text-[#F25A2B]" />
                    <span>کد رهگیری پستی</span>
                  </label>
                  <input
                    type="text"
                    value={trackingCode}
                    onChange={(e) => setTrackingCode(e.target.value)}
                    placeholder="مثلاً: ۵۶۷۸۹۰۱۲۳۴۵۶۷۸۹۰۱۲۳۴"
                    dir="ltr"
                    className="w-full rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2.5 text-left text-xs font-mono text-[#F6EBD3] placeholder-[#8C949C]/60 outline-none focus:border-[#F25A2B]"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2.5 border-t border-[#2B343D] bg-[#141B22] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="rounded-xl border border-[#2B343D] bg-[#1C252E] px-4 py-2.5 text-xs font-semibold text-[#F6EBD3] hover:bg-[#2B343D]"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F25A2B] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#e04d20] disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? "در حال ذخیره..." : "ثبت وضعیت"}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
