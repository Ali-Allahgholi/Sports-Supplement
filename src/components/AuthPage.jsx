import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  User,
  Phone,
  LogIn,
  UserPlus,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

const toEnglishDigits = (str) =>
  String(str).replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

export default function AuthPage({
  isOpen,
  onClose,
  onAuthSuccess,
  pendingProduct = null,
}) {
  const [mode, setMode] = useState("login"); // 'login' | 'register'
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setError("");
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const normalizedPhone = toEnglishDigits(phone.trim()).replace(/\s+/g, "");
    if (!/^09\d{9}$/.test(normalizedPhone)) {
      setError("لطفاً شماره موبایل معتبر ۱۱ رقمی (با شروع ۰۹) وارد کنید.");
      return;
    }

    if (mode === "register") {
      if (!name.trim()) {
        setError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
        return;
      }

      onAuthSuccess({
        name: name.trim(),
        phone: phone.trim(),
        email: "",
        address: "",
        joinedAt: "۱۴۰۵/۰۹/۱۶",
      });
    } else {
      onAuthSuccess({
        name: "",
        phone: phone.trim(),
        email: "",
        address: "",
        joinedAt: "۱۴۰۵/۰۹/۱۶",
      });
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] text-[#F6EBD3]"
          style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          dir="rtl"
        >
          {/* Ambient accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_30%_35%,rgba(242,90,43,0.09),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#222A33]/35 to-transparent [clip-path:polygon(5%_0,38%_0,68%_100%,35%_100%)]"
          />

          <div className="relative z-10 min-h-screen max-w-[1200px] mx-auto px-5 sm:px-10 py-5 sm:py-7 flex flex-col">
            {/* Centered Auth Card */}
            <div className="flex-1 flex items-center justify-center py-8">
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.28 }}
                className="w-full max-w-md bg-gradient-to-b from-[#1C252E] to-[#141B22] border border-[#2B343D] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
              >
                {/* Pending Cart Product Notice */}
                {pendingProduct && (
                  <div className="p-3.5 rounded-2xl bg-[#F25A2B]/12 border border-[#F25A2B]/35 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F25A2B]/20 flex items-center justify-center text-[#F25A2B] shrink-0">
                      <ShoppingBag className="w-5 h-5" />
                    </div>
                    <p className="text-[11px] sm:text-xs text-[#F6EBD3] leading-relaxed">
                      برای افزودن{" "}
                      <strong className="text-white">
                        {pendingProduct.title}
                      </strong>{" "}
                      به سبد خرید، ابتدا وارد شوید یا ثبت‌نام کنید.
                    </p>
                  </div>
                )}

                {/* Title */}
                <div className="text-center space-y-1.5">
                  <h1 className="text-xl sm:text-2xl font-black text-white">
                    {mode === "login"
                      ? "ورود به حساب کاربری"
                      : "ایجاد حساب کاربری ASN"}
                  </h1>
                  <p className="text-xs text-[#8C949C]">
                    {mode === "login"
                      ? "برای ثبت سفارش و مدیریت سبد خرید وارد شوید"
                      : "به جمع ورزشکاران و مشتریان ویژه ASN بپیوندید"}
                  </p>
                </div>

                {/* Mode Switcher */}
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#121820] rounded-xl border border-[#2B343D]">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError("");
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      mode === "login"
                        ? "bg-[#F25A2B] text-white shadow-sm"
                        : "text-[#8C949C] hover:text-white"
                    }`}
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>ورود</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setError("");
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      mode === "register"
                        ? "bg-[#F25A2B] text-white shadow-sm"
                        : "text-[#8C949C] hover:text-white"
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>ثبت‌نام</span>
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  {mode === "register" && (
                    <div className="space-y-1.5">
                      <label className="block text-[11px] font-bold text-[#A8B2BC]">
                        نام و نام خانوادگی
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#8C949C] absolute right-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثلاً: علی محمدی"
                          className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#121820] border border-[#2B343D] focus:border-[#F25A2B] focus:outline-none text-xs text-white placeholder:text-[#8C949C]/50 transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-[#A8B2BC]">
                      شماره موبایل
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8C949C] absolute right-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        dir="ltr"
                        className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#121820] border border-[#2B343D] focus:border-[#F25A2B] focus:outline-none text-xs text-white text-right placeholder:text-[#8C949C]/50 transition-colors"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-[11px] text-red-400 text-center">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] border border-[#FF8559]/50 text-white text-xs sm:text-sm font-black transition-all shadow-[0_10px_28px_-4px_rgba(242,90,43,0.55)] hover:shadow-[0_14px_34px_-4px_rgba(242,90,43,0.75)] cursor-pointer"
                  >
                    {mode === "login"
                      ? pendingProduct
                        ? "ورود و افزودن به سبد خرید"
                        : "ورود به حساب"
                      : pendingProduct
                        ? "ثبت‌نام و افزودن به سبد خرید"
                        : "ایجاد حساب کاربری"}
                  </button>
                </form>

                {/* Guest Continue Option */}
                <div className="pt-2 border-t border-[#2B343D]/70 flex flex-col items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs font-semibold text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer"
                  >
                    ادامه مرور به عنوان مهمان
                  </button>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#8C949C]/80">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>اطلاعات شما به‌صورت امن ذخیره می‌شود</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
