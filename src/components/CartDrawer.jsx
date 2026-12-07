import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Sparkles,
  AlertTriangle,
  User,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatToman } from "../data/products";

const toPersianDigits = (num) => {
  const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/\d/g, (d) => persian[Number(d)]);
};

export default function CartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOrderComplete,
  onBrowseProducts,
  user = null,
  onOpenProfile,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showIncompleteModal, setShowIncompleteModal] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = items.reduce((sum, item) => {
    const priceNum =
      item.priceNum ||
      parseFloat(String(item.price || "0").replace(/[^\d.]/g, "")) ||
      0;
    return sum + priceNum * item.quantity;
  }, 0);

  const handleClose = () => {
    setOrderPlaced(false);
    setShowIncompleteModal(false);
    onClose();
  };

  // Lock background scroll and support Escape key while cart page is open
  useEffect(() => {
    if (!isOpen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const missingFields = [];
  if (!user?.name?.trim()) missingFields.push("نام و نام خانوادگی");
  if (!user?.phone?.trim()) missingFields.push("شماره تماس");
  if (!user?.address?.trim()) missingFields.push("آدرس ارسال");

  const handleCheckout = () => {
    if (!user || missingFields.length > 0) {
      setShowIncompleteModal(true);
      return;
    }
    if (onOrderComplete) {
      onOrderComplete({
        id: `ASN-${Math.floor(10000 + Math.random() * 90000)}`,
        count: totalCount,
        total: totalPrice,
        date: "امروز",
      });
    }
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
    }, 1500);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] text-[#F6EBD3] select-none"
          style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          dir="rtl"
        >
          {/* Ambient background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_25%_35%,rgba(242,90,43,0.08),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#222A33]/35 to-transparent [clip-path:polygon(5%_0,38%_0,68%_100%,35%_100%)]"
          />

          <div className="relative z-10 min-h-screen max-w-[1280px] mx-auto px-5 sm:px-10 lg:px-14 py-5 sm:py-7 flex flex-col">
            {/* Top Navigation Bar */}
            <header className="flex items-center justify-between gap-4 pb-4 border-b border-[#2B343D]/70">
              <div className="flex items-center gap-4 sm:gap-6">
                <button
                  onClick={handleClose}
                  className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F6EBD3] hover:text-white cursor-pointer group transition-colors"
                >
                  <span className="relative inline-block h-[20px] w-[20px] rounded-full border-[1.5px] border-[#F25A2B] transition-transform duration-300 group-hover:scale-110">
                    <i className="absolute left-[4px] top-[6.5px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
                    <i className="absolute right-[4px] top-[6.5px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
                  </span>
                  <span className="font-black text-sm tracking-widest">
                    ASN
                  </span>
                </button>

                <span className="h-4 w-px bg-[#2B343D]" />

                <button
                  onClick={handleClose}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer group"
                ></button>
              </div>

              <div className="hidden md:flex items-center gap-3 text-xs font-bold text-[#F6EBD3]">
                <span className="h-2 w-2 rounded-full bg-[#F25A2B] shadow-[0_0_8px_#F25A2B]" />
                <span>سبد خرید و تسویه حساب</span>
                {totalCount > 0 && (
                  <span className="px-2 py-0.5 text-[10px] rounded-full bg-[#222A33] border border-[#2B343D] text-[#A8B2BC]">
                    {toPersianDigits(totalCount)} کالا
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {items.length > 0 && !orderPlaced && (
                  <button
                    onClick={onClearCart}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C242D] border border-[#2B343D] hover:border-red-500/40 text-[11px] font-medium text-[#8C949C] hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">خالی کردن سبد</span>
                  </button>
                )}
                <button
                  onClick={handleClose}
                  aria-label="بستن صفحه سبد خرید"
                  className="p-2 rounded-full bg-[#1C242D] border border-[#2B343D] text-[#8C949C] hover:text-white hover:border-[#3A4552] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Page Content */}
            <div className="flex-1 py-8 sm:py-10 flex flex-col justify-center">
              {orderPlaced ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-md mx-auto text-center space-y-5 bg-[#1A222B]/90 border border-[#2B343D] rounded-3xl p-8 sm:p-10 shadow-2xl"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl sm:text-2xl font-black text-white">
                      سفارش با موفقیت ثبت شد!
                    </h2>
                    <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed">
                      کد پیگیری سفارش شما:{" "}
                      <strong className="text-[#F25A2B] font-black tracking-wider">
                        ASN-89420
                      </strong>
                    </p>
                    <p className="text-xs text-[#8C949C] leading-relaxed">
                      مکمل‌های شما در بسته‌بندی ایزوله و تحت کنترل دمایی به زودی
                      ارسال خواهند شد.
                    </p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] text-xs font-black text-white transition-all shadow-lg shadow-[#F25A2B]/30 cursor-pointer"
                  >
                    <span>بازگشت به فروشگاه</span>
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-md mx-auto text-center space-y-5 bg-[#1A222B]/80 border border-[#2B343D] rounded-3xl p-8 sm:p-10 shadow-2xl"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-[#222A33] border border-[#2B343D] flex items-center justify-center text-[#8C949C]">
                    <ShoppingBag className="w-9 h-9" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-xl font-black text-white">
                      سبد خرید شما خالی است
                    </h2>
                    <p className="text-xs sm:text-sm text-[#8C949C] leading-relaxed">
                      هنوز هیچ مکملی به سبد خرید اضافه نکرده‌اید. فرمولاسیون‌های
                      علمی و تخصصی ASN را بررسی کنید.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      handleClose();
                      if (onBrowseProducts) onBrowseProducts();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] text-xs sm:text-sm font-black text-white transition-all shadow-[0_10px_28px_-4px_rgba(242,90,43,0.5)] cursor-pointer"
                  >
                    <span>مشاهده کاتالوگ محصولات</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Right Column: Items List */}
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F25A2B] mb-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>محصولات انتخاب‌شده</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black text-white">
                          سبد خرید شما
                        </h1>
                      </div>
                      <span className="text-xs text-[#8C949C]">
                        {toPersianDigits(totalCount)} قلم کالا
                      </span>
                    </div>

                    <div className="space-y-3.5">
                      <AnimatePresence>
                        {items.map((item) => {
                          const unitPrice =
                            item.priceNum ||
                            parseFloat(
                              String(item.price || "0").replace(/[^\d.]/g, ""),
                            ) ||
                            0;
                          const lineTotal = unitPrice * item.quantity;

                          return (
                            <motion.div
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.96 }}
                              className="p-4 sm:p-5 rounded-2xl bg-[#1A222C]/90 border border-[#2B343D] hover:border-[#3A4552] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg"
                            >
                              {/* Thumbnail & Info */}
                              <div className="flex items-center gap-4 min-w-0">
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#0E1318] border border-white/5 overflow-hidden flex-shrink-0">
                                  <img
                                    src={item.image || "./creatine-card.jpg"}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="min-w-0 space-y-1">
                                  <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
                                    {item.title}
                                  </h3>
                                  {item.subtitle && (
                                    <p className="text-xs text-[#8C949C] truncate">
                                      {item.subtitle}
                                    </p>
                                  )}
                                  <div className="text-xs text-[#A8B2BC] pt-0.5">
                                    قیمت واحد:{" "}
                                    <span className="font-bold text-[#F6EBD3]">
                                      {item.price || formatToman(unitPrice)}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* Controls & Line Total */}
                              <div className="flex items-center justify-between sm:justify-end gap-5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#2B343D]/70">
                                {/* Quantity Stepper */}
                                <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#131920] border border-[#2B343D]">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                    className="text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                                    title="افزایش"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="text-xs sm:text-sm font-black text-white w-5 text-center">
                                    {toPersianDigits(item.quantity)}
                                  </span>
                                  <button
                                    onClick={() =>
                                      onUpdateQuantity(item.id, -1)
                                    }
                                    className="text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                                    title="کاهش"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                {/* Line Price */}
                                <div className="text-left min-w-[115px]">
                                  <div className="text-sm sm:text-base font-black text-[#F25A2B]">
                                    {formatToman(lineTotal)}
                                  </div>
                                </div>

                                {/* Remove Button */}
                                <button
                                  onClick={() => onRemoveItem(item.id)}
                                  className="p-2 rounded-full bg-[#131920] border border-[#2B343D] text-[#8C949C] hover:text-red-400 hover:border-red-500/40 transition-colors cursor-pointer"
                                  title="حذف از سبد"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Left Column: Order Summary Card */}
                  <div className="lg:col-span-4 lg:sticky lg:top-8">
                    <div className="rounded-3xl bg-gradient-to-b from-[#1C252E] to-[#141B22] border border-[#2B343D] p-6 sm:p-7 shadow-2xl space-y-5">
                      <div className="flex items-center justify-between pb-4 border-b border-[#2B343D]">
                        <h2 className="text-base sm:text-lg font-black text-white">
                          خلاصه سفارش
                        </h2>
                        <span className="px-2.5 py-1 rounded-full bg-[#F25A2B]/15 border border-[#F25A2B]/30 text-[10px] font-bold text-[#F25A2B]">
                          ارسال رایگان
                        </span>
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm">
                        <div className="flex items-center justify-between text-[#A8B2BC]">
                          <span>تعداد کل اقلام</span>
                          <span className="font-bold text-[#F6EBD3]">
                            {toPersianDigits(totalCount)} عدد
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#A8B2BC]">
                          <span>جمع کل محصولات</span>
                          <span className="font-bold text-[#F6EBD3]">
                            {formatToman(totalPrice)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#A8B2BC]">
                          <span className="flex items-center gap-1.5">
                            <Truck className="w-3.5 h-3.5 text-emerald-400" />
                            <span>ارسال تخصصی و ایزوله</span>
                          </span>
                          <span className="text-emerald-400 font-bold">
                            رایگان
                          </span>
                        </div>

                        <div className="pt-4 mt-2 border-t border-[#2B343D] flex items-center justify-between">
                          <span className="text-sm font-black text-white">
                            مبلغ قابل پرداخت
                          </span>
                          <span className="text-lg sm:text-xl font-black text-[#F25A2B]">
                            {formatToman(totalPrice)}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#131920]/80 border border-[#2B343D]/80 flex items-start gap-2.5 text-[11px] text-[#8C949C] leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>
                          تضمین اصالت ۱۰۰٪ آزمایشگاهی (HPLC) و بازگشت وجه در
                          صورت عدم رضایت.
                        </span>
                      </div>

                      <div className="space-y-2.5 pt-1">
                        <button
                          onClick={handleCheckout}
                          className="w-full py-3.5 px-6 rounded-full bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] border border-[#FF8559]/50 text-white text-xs sm:text-sm font-black tracking-wide transition-all duration-200 shadow-[0_10px_28px_-4px_rgba(242,90,43,0.55)] hover:shadow-[0_14px_34px_-4px_rgba(242,90,43,0.75)] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                        >
                          تکمیل خرید و پرداخت نهایی
                        </button>

                        <button
                          onClick={() => {
                            handleClose();
                            if (onBrowseProducts) onBrowseProducts();
                          }}
                          className="w-full py-2.5 px-4 rounded-full bg-transparent hover:bg-[#222A33] border border-[#2B343D] text-[#A8B2BC] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                        >
                          افزودن محصولات بیشتر
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Incomplete Profile / Address Modal */}
          <AnimatePresence>
            {showIncompleteModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
                onClick={() => setShowIncompleteModal(false)}
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#1C252E] to-[#141B22] border border-[#2B343D] p-6 sm:p-7 shadow-2xl text-right space-y-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-[#F25A2B]/15 border border-[#F25A2B]/35 flex items-center justify-center text-[#F25A2B] shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-black text-white">
                          تکمیل اطلاعات کاربری
                        </h3>
                        <p className="text-[11px] text-[#8C949C]">
                          پیش از ثبت نهایی سفارش
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowIncompleteModal(false)}
                      className="text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                      aria-label="بستن"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed">
                    برای تکمیل سفارش و ارسال بسته، لطفاً اطلاعات حساب کاربری و آدرس خود را کامل کنید.
                  </p>

                  {missingFields.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-[#121820] border border-[#2B343D] space-y-1.5">
                      <div className="text-[11px] font-bold text-[#F25A2B]">
                        موارد ناقص:
                      </div>
                      <ul className="text-xs text-[#F6EBD3]/90 space-y-1 list-disc list-inside">
                        {missingFields.map((field) => (
                          <li key={field}>{field}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <button
                      onClick={() => {
                        setShowIncompleteModal(false);
                        onClose();
                        if (onOpenProfile) onOpenProfile();
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] text-white text-xs font-black shadow-lg shadow-[#F25A2B]/30 transition-all cursor-pointer"
                    >
                      <User className="w-4 h-4" />
                      <span>تکمیل پروفایل</span>
                    </button>
                    <button
                      onClick={() => setShowIncompleteModal(false)}
                      className="py-3 px-5 rounded-full bg-[#222A33] hover:bg-[#2B343D] text-xs font-bold text-[#A8B2BC] hover:text-white transition-colors cursor-pointer"
                    >
                      بازگشت
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
