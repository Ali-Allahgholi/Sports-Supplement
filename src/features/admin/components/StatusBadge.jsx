import React from "react";

const STATUS_MAP = {
  // Order statuses
  pending: {
    label: "در انتظار بررسی",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dot: "bg-amber-400",
  },
  processing: {
    label: "در حال پردازش",
    className: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    dot: "bg-sky-400",
  },
  shipped: {
    label: "ارسال‌شده",
    className: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
    dot: "bg-indigo-400",
  },
  delivered: {
    label: "تحویل‌شده",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  cancelled: {
    label: "لغوشده",
    className: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    dot: "bg-rose-400",
  },
  // Product / category / user statuses
  active: {
    label: "فعال",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    dot: "bg-emerald-400",
  },
  inactive: {
    label: "غیرفعال",
    className: "bg-[#2B343D]/70 text-[#8C949C] border-[#2B343D]",
    dot: "bg-[#8C949C]",
  },
  out_of_stock: {
    label: "ناموجود",
    className: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    dot: "bg-rose-400",
  },
  low_stock: {
    label: "موجودی کم",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dot: "bg-amber-400",
  },
  blocked: {
    label: "مسدود",
    className: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    dot: "bg-rose-400",
  },
  // Roles
  admin: {
    label: "مدیر",
    className: "bg-[#F25A2B]/15 text-[#F25A2B] border-[#F25A2B]/35",
    dot: "bg-[#F25A2B]",
  },
  user: {
    label: "مشتری",
    className: "bg-[#2B343D]/70 text-[#F6EBD3]/85 border-[#2B343D]",
    dot: "bg-[#8C949C]",
  },
};

export const ORDER_STATUS_OPTIONS = [
  { value: "pending", label: "در انتظار بررسی" },
  { value: "processing", label: "در حال پردازش" },
  { value: "shipped", label: "ارسال‌شده" },
  { value: "delivered", label: "تحویل‌شده" },
  { value: "cancelled", label: "لغوشده" },
];

export default function StatusBadge({ status, label }) {
  const cfg = STATUS_MAP[status] || {
    label: label || status || "-",
    className: "bg-[#2B343D]/70 text-[#8C949C] border-[#2B343D]",
    dot: "bg-[#8C949C]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${cfg.className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {label || cfg.label}
    </span>
  );
}
