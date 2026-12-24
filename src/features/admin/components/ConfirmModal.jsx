import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";

export default function ConfirmModal({
  isOpen,
  title = "تایید عملیات",
  description = "آیا از انجام این عملیات مطمئن هستید؟",
  confirmLabel = "تایید",
  cancelLabel = "انصراف",
  danger = true,
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape" && !loading) onCancel?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, loading, onCancel]);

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
            onClick={() => !loading && onCancel?.()}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="absolute left-4 top-4 rounded-lg p-1.5 text-[#8C949C] transition hover:bg-[#2B343D] hover:text-[#F6EBD3]"
              aria-label="بستن"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-start gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                  danger
                    ? "border-rose-500/30 bg-rose-500/15 text-rose-400"
                    : "border-[#F25A2B]/30 bg-[#F25A2B]/15 text-[#F25A2B]"
                }`}
              >
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1 pl-6">
                <h3 className="text-base font-bold text-[#F6EBD3]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8C949C]">
                  {description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCancel}
                disabled={loading}
                className="rounded-xl border border-[#2B343D] bg-[#161D25] px-4 py-2 text-xs font-semibold text-[#F6EBD3] transition hover:bg-[#2B343D] disabled:opacity-50"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className={`rounded-xl px-4 py-2 text-xs font-bold text-white transition disabled:opacity-50 ${
                  danger
                    ? "bg-rose-600 hover:bg-rose-500"
                    : "bg-[#F25A2B] hover:bg-[#e04d20]"
                }`}
              >
                {loading ? "در حال انجام..." : confirmLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
