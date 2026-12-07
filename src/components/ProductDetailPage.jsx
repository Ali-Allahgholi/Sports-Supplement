import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingBag, X, ShieldCheck, Check, User } from "lucide-react";
import { formatToman } from "../data/products";

// Helper to convert English digits to Persian digits for dynamic prices/numbers
const toPersianDigits = (num) => {
  const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/\d/g, (d) => persian[Number(d)]);
};

// Custom SVG supplement tub icon at varying sizes (matches reference bottle selector)
function SupplementTubIcon({ active, heightClass }) {
  return (
    <svg
      viewBox="0 0 28 36"
      fill="none"
      className={`${heightClass} w-auto transition-all duration-300 ${
        active
          ? "text-[#F6EBD3] drop-shadow-[0_0_8px_rgba(242,90,43,0.55)] scale-110"
          : "text-[#8C949C]/45 group-hover:text-[#F6EBD3]/75"
      }`}
    >
      {/* Lid */}
      <rect x="5" y="2" width="18" height="4.5" rx="1.5" fill="currentColor" opacity={active ? 1 : 0.7} />
      {/* Neck */}
      <rect x="6.5" y="7" width="15" height="2" fill="currentColor" opacity={active ? 0.85 : 0.5} />
      {/* Body */}
      <rect x="3.5" y="9.5" width="21" height="24.5" rx="3" fill="currentColor" />
      {/* Label stripe */}
      <rect
        x="6"
        y="15"
        width="16"
        height="11"
        rx="1.5"
        fill={active ? "#F25A2B" : "#161D25"}
        opacity={active ? 0.95 : 0.65}
      />
    </svg>
  );
}

export default function ProductDetailPage({
  product,
  category,
  onClose,
  onSelectProduct,
  onAddToCart,
  onOpenCart,
  cartCount = 0,
  user = null,
  onOpenProfile,
}) {
  const sizes = product?.sizes || [
    { label: "بسته استاندارد", servings: product?.servingsCount || 60, multiplier: 1 },
  ];
  const defaultIdx =
    typeof product?.defaultSizeIndex === "number" && sizes[product.defaultSizeIndex]
      ? product.defaultSizeIndex
      : 0;

  const [selectedSizeIdx, setSelectedSizeIdx] = useState(defaultIdx);
  const [justAdded, setJustAdded] = useState(false);

  // Reset selected size when switching to another product
  useEffect(() => {
    const nextSizes = product?.sizes || [];
    const nextDefault =
      typeof product?.defaultSizeIndex === "number" && nextSizes[product.defaultSizeIndex]
        ? product.defaultSizeIndex
        : 0;
    setSelectedSizeIdx(nextDefault);
  }, [product?.id]);

  // Keyboard navigation (Escape to close, Left/Right arrows to switch product in category)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (category?.items?.length > 1) {
        const currentIdx = category.items.findIndex((p) => p.id === product.id);
        if (currentIdx === -1) return;
        if (e.key === "ArrowLeft") {
          const nextIdx = (currentIdx + 1) % category.items.length;
          onSelectProduct(category.items[nextIdx]);
        } else if (e.key === "ArrowRight") {
          const prevIdx = (currentIdx - 1 + category.items.length) % category.items.length;
          onSelectProduct(category.items[prevIdx]);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product?.id, category, onClose, onSelectProduct]);

  // Lock background page scroll while product detail overlay is open
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  if (!product) return null;

  const activeSize = sizes[selectedSizeIdx] || sizes[0];
  const basePrice = product.priceNum || 2400000;
  const computedPriceNum = Math.round((basePrice * (activeSize?.multiplier || 1)) / 10000) * 10000;
  const computedPriceStr = formatToman(computedPriceNum);

  const categoryItems = category?.items || [product];

  const handleBuyNow = () => {
    if (!onAddToCart) return;
    const added = onAddToCart({
      id: `${product.id}-${activeSize.label}`,
      title: `${product.title.join(" ")} (${activeSize.label})`,
      subtitle: product.subtitle,
      price: computedPriceStr,
      priceNum: computedPriceNum,
      image: product.image,
    });
    if (added !== false) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);
    }
  };

  // Height classes for the bottom tub icons to visually scale from small to large
  const tubHeights = ["h-5", "h-6", "h-7", "h-8", "h-9"];

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[45] overflow-y-auto lg:overflow-hidden bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] text-[#F6EBD3]"
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      {/* Subtle ambient background accents matching DarkSlateBackground */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_25%_45%,rgba(242,90,43,0.08),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#222A33]/35 to-transparent [clip-path:polygon(5%_0,38%_0,68%_100%,35%_100%)]"
      />

      <div className="relative z-10 lg:h-screen min-h-screen lg:min-h-0 max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14 py-4 sm:py-5 flex flex-col justify-between">
        {/* TOP BAR (matches reference header) */}
        <header className="flex items-center justify-between gap-4 pb-3 border-b border-[#2B343D]/60 shrink-0">
          {/* Right (Start in RTL): Brand Mark & Back */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F6EBD3] hover:text-white cursor-pointer group transition-colors"
            >
              <span className="relative inline-block h-[20px] w-[20px] rounded-full border-[1.5px] border-[#F25A2B] transition-transform duration-300 group-hover:scale-110">
                <i className="absolute left-[4px] top-[6.5px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
                <i className="absolute right-[4px] top-[6.5px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
              </span>
              <span className="font-black text-sm tracking-widest">ASN</span>
            </button>

            <span className="hidden sm:block h-4 w-px bg-[#2B343D]" />

            <button
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer group"
            >
              <ArrowRight className="w-4 h-4 text-[#F25A2B] transition-transform group-hover:translate-x-0.5" />
              <span>بازگشت به محصولات</span>
            </button>
          </div>

          {/* Center: Category & Active Indicator */}
          <div className="hidden md:flex items-center gap-6 text-[11px] font-semibold tracking-wide">
            <span className="relative flex items-center gap-2 text-[#F6EBD3]">
              <span className="h-2 w-2 rounded-full bg-[#F25A2B] shadow-[0_0_8px_#F25A2B]" />
              <span>{category?.title || "کاتالوگ محصولات"}</span>
            </span>
            <span className="text-[#8C949C]">فرمولاسیون بالینی</span>
            <span className="text-[#8C949C] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F25A2B]" />
              تاییدیه WADA
            </span>
          </div>

          {/* Left (End in RTL): Outlined Pill Profile / Cart / Close */}
          <div className="flex items-center gap-2.5">
            {onOpenProfile && (
              <button
                onClick={onOpenProfile}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#2B343D] hover:border-[#F25A2B] bg-[#1C242D]/80 text-[11px] font-bold text-[#F6EBD3] transition-all cursor-pointer"
                title={user ? "پنل کاربری" : "ورود یا ثبت‌نام"}
              >
                <User className={`w-3.5 h-3.5 ${user ? "text-emerald-400" : "text-[#F25A2B]"}`} />
                <span className="hidden sm:inline max-w-[75px] truncate">{user ? (user.name || "پروفایل") : "پروفایل"}</span>
              </button>
            )}
            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F6EBD3]/35 hover:border-[#F25A2B] hover:bg-[#F25A2B]/10 text-[11px] font-bold tracking-wide text-[#F6EBD3] transition-all cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#F25A2B]" />
              <span>سبد خرید</span>
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#F25A2B] text-white leading-none">
                  {toPersianDigits(cartCount)}
                </span>
              )}
            </button>
            <button
              onClick={onClose}
              aria-label="بستن صفحه محصول"
              className="p-2 rounded-full bg-[#1C242D] border border-[#2B343D] text-[#8C949C] hover:text-white hover:border-[#3A4552] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* MAIN EDITORIAL SHOWCASE */}
        <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center py-4 lg:py-2">
          {/* CONTENT COLUMN (Right side in RTL) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-4 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                {/* Title & Subtitle */}
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#F25A2B] tracking-wide mb-2">
                    <span>{product.subtitle}</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-white leading-[1.12]">
                    {product.title.join(" ")}
                  </h1>
                </div>

                {/* Description & Ingredients */}
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed">
                    {product.desc}
                  </p>
                  {product.ingredients && (
                    <p className="text-[11px] text-[#8C949C] leading-relaxed">
                      <span className="text-[#F6EBD3]/80 font-semibold">ترکیبات: </span>
                      {product.ingredients}
                    </p>
                  )}
                </div>

                {/* NUTRITION FACTS (5-BOX GRID LIKE REFERENCE) */}
                <div className="pt-1">
                  <div className="text-[11px] font-extrabold tracking-wider text-[#F6EBD3] mb-3 flex items-center justify-between max-w-2xl">
                    <span>ارزش غذایی و ترکیبات موثره</span>
                    <span className="text-[10px] font-normal text-[#8C949C]">
                      مقادیر در هر سروینگ ({product.servingSize})
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5 max-w-2xl">
                    {product.nutrition?.map((item, idx) => {
                      const isPrimary = idx === 0;
                      return (
                        <div
                          key={item.label}
                          className={`flex flex-col justify-between rounded-sm p-3 text-center transition-transform duration-200 hover:-translate-y-0.5 ${
                            isPrimary
                              ? "bg-gradient-to-b from-[#F25A2B] to-[#D4481D] text-white shadow-lg shadow-[#F25A2B]/25 border border-[#FF7A4D]/40"
                              : "bg-[#1A222B]/95 border border-[#2B343D] text-[#F6EBD3] hover:border-[#3A4552]"
                          }`}
                        >
                          <span
                            className={`text-[10px] font-medium leading-tight min-h-[26px] flex items-center justify-center ${
                              isPrimary ? "text-white/90" : "text-[#8C949C]"
                            }`}
                          >
                            {item.label}
                          </span>
                          <span className="text-base sm:text-lg font-black my-2 tracking-tight">
                            {item.value}
                          </span>
                          <span
                            className={`text-[9.5px] pt-1.5 border-t ${
                              isPrimary
                                ? "border-white/25 text-white/95 font-semibold"
                                : "border-[#2B343D] text-[#8C949C]"
                            }`}
                          >
                            {item.sub}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Disclaimer Notes */}
                  <div className="mt-3 space-y-0.5 text-[10px] text-[#8C949C]/80">
                    <p>* درصد مقادیر روزانه بر اساس رژیم ورزشی استاندارد و استانداردهای آزمایشگاهی HPLC محاسبه شده است.</p>
                    <p>* تولیدشده در اتاق‌های تمیز cGMP و عاری از هرگونه مواد ممنوعه WADA.</p>
                  </div>
                </div>

                {/* CTA BUTTON ROW */}
                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    onClick={handleBuyNow}
                    className={`inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full border text-white text-xs sm:text-sm font-black tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                      justAdded
                        ? "bg-emerald-600 border-emerald-400/60 shadow-[0_10px_28px_-4px_rgba(16,185,129,0.5)]"
                        : "bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] border-[#FF8559]/50 shadow-[0_10px_28px_-4px_rgba(242,90,43,0.55)] hover:shadow-[0_14px_34px_-4px_rgba(242,90,43,0.75)]"
                    }`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>به سبد خرید اضافه شد</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>افزودن به سبد خرید — {computedPriceStr}</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {product.tags?.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#1C242D] border border-[#2B343D] text-[10px] text-[#A8B2BC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* BOTTOM PACKAGE / WEIGHT SELECTOR (Matches Pepsi bottle size selector) */}
            <div className="pt-3 border-t border-[#2B343D]/50">
              <div className="flex items-end gap-5 sm:gap-8 overflow-x-auto pb-1">
                {sizes.map((size, idx) => {
                  const isActive = idx === selectedSizeIdx;
                  const heightClass = tubHeights[Math.min(idx, tubHeights.length - 1)];
                  return (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSizeIdx(idx)}
                      className="group flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none shrink-0"
                    >
                      <SupplementTubIcon active={isActive} heightClass={heightClass} />
                      <span
                        className={`text-[10px] font-bold transition-colors ${
                          isActive ? "text-[#F6EBD3]" : "text-[#8C949C]/70 group-hover:text-[#F6EBD3]/80"
                        }`}
                      >
                        {size.label}
                      </span>
                      <span
                        className={`h-0.5 w-4 rounded-full transition-all ${
                          isActive ? "bg-[#F25A2B] opacity-100" : "bg-transparent opacity-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* VISUAL COLUMN (Left side in RTL) */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center order-1 lg:order-2">
            {/* Center: Product Image + Radial Glow */}
            <div className="relative w-full flex items-center justify-center py-2">
              {/* Glow behind product */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-72 h-72 sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] rounded-full bg-[#F25A2B]/15 blur-3xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="relative flex flex-col items-center"
                >
                  <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[360px] lg:h-[360px] xl:w-[390px] xl:h-[390px] rounded-3xl overflow-hidden border border-[#2B343D]/80 bg-[#0E1318] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.85)]">
                    <img
                      src={product.image}
                      alt={product.title.join(" ")}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161D25]/70 via-transparent to-transparent pointer-events-none" />
                  </div>
                  {/* Floor shadow */}
                  <div className="w-52 sm:w-64 h-4 mt-4 rounded-full bg-black/60 blur-md" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>
    </motion.div>,
    document.body
  );
}
