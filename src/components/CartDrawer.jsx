import React, { useState } from "react";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseProducts,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const totalPrice = items.reduce((sum, item) => {
    const priceNum = item.priceNum || parseFloat((item.price || "0").replace(/[^\d.]/g, "")) || 0;
    return sum + priceNum * item.quantity;
  }, 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
    }, 1500);
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-start select-none" dir="rtl">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Drawer Content */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md h-full bg-gradient-to-b from-[#182028] via-[#141B22] to-[#10151B] border-l border-[#2B343D] text-[#F6EBD3] flex flex-col justify-between shadow-2xl"
            style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          >
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-[#2B343D] flex items-center justify-between bg-[#1A222C]/60">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F25A2B]/15 border border-[#F25A2B]/30 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-[#F25A2B]" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <span>سبد خرید شما</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#222A33] border border-[#2B343D] text-[#8C949C]">
                      {totalCount} کالا
                    </span>
                  </h2>
                  <p className="text-[11px] text-[#8C949C]">محصولات بیومولکولی اختصاصی ASN</p>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-[#222A33] hover:bg-[#2B343D] flex items-center justify-center text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                aria-label="بستن سبد خرید"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {orderPlaced ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">سفارش با موفقیت ثبت شد!</h3>
                    <p className="text-xs text-[#8C949C] max-w-xs mx-auto leading-relaxed">
                      شماره پیگیری سفارش شما: <strong className="text-[#F25A2B]">ASN-89420</strong>
                      <br />
                      محصولات شما در بسته‌بندی ایمن و تحت کنترل دمایی به زودی ارسال خواهند شد.
                    </p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#222A33] hover:bg-[#2B343D] text-xs font-bold text-[#F6EBD3] transition-colors cursor-pointer"
                  >
                    <span>بستن پنجره</span>
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#222A33] border border-[#2B343D] flex items-center justify-center text-[#8C949C]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">سبد خرید شما خالی است</h3>
                    <p className="text-xs text-[#8C949C] max-w-xs mx-auto leading-relaxed">
                      هنوز هیچ مکملی به سبد خرید اضافه نکرده‌اید. فرمولاسیون‌های علمی ما را بررسی کنید.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      handleClose();
                      if (onBrowseProducts) onBrowseProducts();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F25A2B] hover:bg-[#ff6938] text-xs font-bold text-white transition-all shadow-md shadow-[#F25A2B]/20 cursor-pointer"
                  >
                    <span>مشاهده محصولات</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-3 sm:p-3.5 rounded-xl bg-[#1A222C] border border-[#2B343D] flex items-center gap-3.5 hover:border-[#3A4552] transition-colors"
                    >
                      {/* Product Thumbnail */}
                      <div className="w-16 h-16 rounded-lg bg-[#10151B] border border-white/5 overflow-hidden flex-shrink-0">
                        <img
                          src={item.image || "./creatine-card.jpg"}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-white truncate mb-0.5">
                          {item.title}
                        </h4>
                        {item.subtitle && (
                          <p className="text-[10px] text-[#8C949C] truncate mb-1">
                            {item.subtitle}
                          </p>
                        )}
                        <span className="text-xs font-extrabold text-[#F25A2B] tracking-tight">
                          {item.price || `${item.priceNum} $`}
                        </span>
                      </div>

                      {/* Quantity Selector & Delete */}
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#8C949C] hover:text-red-400 p-1 transition-colors cursor-pointer"
                          title="حذف از سبد"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#222A33] border border-[#2B343D]">
                          <button
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                            title="کاهش"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                            title="افزایش"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && !orderPlaced && (
              <div className="p-5 sm:p-6 border-t border-[#2B343D] bg-[#1A222C]/90 backdrop-blur-md space-y-3.5">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#8C949C]">
                    <span>تعداد کل اقلام:</span>
                    <span>{totalCount} عدد</span>
                  </div>
                  <div className="flex items-center justify-between text-[#8C949C]">
                    <span>ارسال تخصصی و ایزوله:</span>
                    <span className="text-emerald-400 font-bold">رایگان</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-black text-white pt-2 border-t border-[#2B343D]">
                    <span>مبلغ قابل پرداخت:</span>
                    <span className="text-[#F25A2B] text-base font-extrabold">
                      {totalPrice.toFixed(2)} $
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-[#8C949C]">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>تضمین اصالت ۱۰۰٪ کالا و بازگشت وجه در صورت عدم رضایت</span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-lg bg-[#F25A2B] hover:bg-[#ff6938] text-white text-xs sm:text-sm font-bold tracking-wide transition-all shadow-lg shadow-[#F25A2B]/25 active:scale-[0.98] cursor-pointer"
                >
                  ثبت نهایی سفارش و پرداخت
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
