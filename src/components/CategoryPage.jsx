import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { ArrowRight, X, Sparkles, ShoppingBag, User } from "lucide-react";
import ProductCard from "./ProductCard";

const toPersianDigits = (num) => {
  const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/\d/g, (d) => persian[Number(d)]);
};

export default function CategoryPage({
  category,
  onClose,
  onSelectProduct,
  onOpenCart,
  cartCount = 0,
  user = null,
  onOpenProfile,
}) {
  useEffect(() => {
    if (!category) return;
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
  }, [category, onClose]);

  if (!category) return null;

  const allProducts = [...(category.items || []), ...(category.extraItems || [])];

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-40 overflow-y-auto bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] text-[#F6EBD3]"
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

      <div className="relative z-10 min-h-screen max-w-[1200px] mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6 flex flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#2B343D]/70">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F6EBD3] hover:text-white cursor-pointer group transition-colors"
            >
              <span className="relative inline-block h-[18px] w-[18px] rounded-full border-[1.5px] border-[#F25A2B]">
                <i className="absolute left-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
                <i className="absolute right-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
              </span>
              <span className="font-black text-sm tracking-widest">ASN</span>
            </button>

            <span className="hidden sm:block h-4 w-px bg-[#2B343D]" />

            <button
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer group"
            >
              <ArrowRight className="w-4 h-4 text-[#F25A2B] transition-transform group-hover:translate-x-0.5" />
              <span>بازگشت به دسته‌بندی‌ها</span>
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-[#F6EBD3]">
            <span className="h-2 w-2 rounded-full bg-[#F25A2B] shadow-[0_0_8px_#F25A2B]" />
            <span>{category.title}</span>
          </div>

          <div className="flex items-center gap-2">
            {onOpenProfile && (
              <button
                onClick={onOpenProfile}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2B343D] hover:border-[#F25A2B] bg-[#1C242D]/80 text-[11px] font-bold text-[#F6EBD3] transition-all cursor-pointer"
                title={user ? "پنل کاربری" : "ورود یا ثبت‌نام"}
              >
                <User className={`w-3.5 h-3.5 ${user ? "text-emerald-400" : "text-[#F25A2B]"}`} />
                <span className="hidden sm:inline max-w-[70px] truncate">
                  {user ? user.name || "پروفایل" : "پروفایل"}
                </span>
              </button>
            )}

            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#F6EBD3]/35 hover:border-[#F25A2B] bg-[#1C242D]/80 text-[11px] font-bold text-[#F6EBD3] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#F25A2B]" />
              <span className="hidden sm:inline">سبد خرید</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#F25A2B] text-white leading-none">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </button>

            <button
              onClick={onClose}
              aria-label="بستن صفحه دسته‌بندی"
              className="p-2 rounded-full bg-[#1C242D] border border-[#2B343D] text-[#8C949C] hover:text-white hover:border-[#3A4552] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Category Hero Header */}
        <div className="py-6 sm:py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F25A2B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>تمامی محصولات این لاین تخصصی</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              {category.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#8C949C] max-w-2xl leading-relaxed">
              {category.tagline}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#1A222B] border border-[#2B343D] text-xs font-bold text-[#F6EBD3]">
            <span className="h-2 w-2 rounded-full bg-[#F25A2B]" />
            <span>{toPersianDigits(allProducts.length)} محصول تخصصی</span>
          </div>
        </div>

        {/* Full Grid of Category Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 justify-items-center pb-12">
          {allProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              image={prod.image}
              title={prod.title}
              subtitle={prod.subtitle}
              price={prod.price}
              onSelect={() => onSelectProduct(prod)}
            />
          ))}
        </div>
      </div>
    </motion.div>,
    document.body
  );
}
