import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Home, Grid, Info, ShoppingBag, User, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function SiteHeader({
  activePage = "hero", // 'hero' | 'products'
  onBrandClick,
  onGoHome,
  onGoProducts,
  onOpenAbout,
  onOpenCart,
  cartCount = 0,
  user = null,
  onOpenProfile,
  rightSlot = null,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (fn) => {
    setMobileMenuOpen(false);
    if (fn) fn();
  };

  const mobileFixedHeader = createPortal(
    <div
      className="sm:hidden fixed top-0 inset-x-0 z-30 px-4 py-2.5 bg-[#161D25]/85 backdrop-blur-md border-b border-[#2B343D]/60"
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      <div className="flex items-center justify-between gap-2">
        {/* Right (Start in RTL): Combined Menu Toggle + ASN Brand */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
          className="h-9 px-3 rounded-full bg-[#182028]/95 border border-[#2B343D] hover:border-[#F25A2B] flex items-center gap-2 text-xs font-black tracking-wider text-[#F6EBD3] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4 text-[#F25A2B]" />
          ) : (
            <Menu className="w-4 h-4 text-[#F6EBD3]" />
          )}
          <span className="h-3.5 w-px bg-[#2B343D]" />
          <span className="relative inline-block h-[15px] w-[15px] rounded-full border-[1.5px] border-[#F25A2B]">
            <i className="absolute left-[2.5px] top-[5px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
            <i className="absolute right-[2.5px] top-[5px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
          </span>
          <span>ASN</span>
        </button>

        {/* Left (End in RTL): Profile + Cart */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNav(onOpenProfile)}
            aria-label={user ? "پنل کاربری" : "ورود یا ثبت‌نام"}
            className="relative h-9 px-2.5 rounded-full bg-[#182028]/95 border border-[#2B343D] flex items-center gap-1.5 text-[11px] font-bold text-[#F6EBD3] cursor-pointer"
          >
            <User className={`w-3.5 h-3.5 ${user ? "text-emerald-400" : "text-[#F25A2B]"}`} />
            <span className="max-w-[60px] truncate">
              {user ? user.name || "پروفایل" : "پروفایل"}
            </span>
          </button>

          <button
            onClick={() => handleNav(onOpenCart)}
            aria-label="سبد خرید"
            className="relative w-9 h-9 rounded-full bg-[#182028]/95 border border-[#2B343D] flex items-center justify-center text-[#F6EBD3] cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#F25A2B]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -left-1 min-w-[16px] h-[16px] px-1 flex items-center justify-center rounded-full bg-[#F25A2B] text-[9px] font-bold text-white leading-none shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mt-2 p-2 rounded-2xl bg-[#182028]/98 backdrop-blur-xl border border-[#2B343D] shadow-2xl space-y-1"
          >
            <button
              onClick={() => handleNav(onGoHome)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activePage === "hero"
                  ? "bg-[#222A33] text-[#F6EBD3] border border-white/10"
                  : "text-[#8C949C] hover:text-white hover:bg-[#222A33]"
              }`}
            >
              <Home className={`w-4 h-4 ${activePage === "hero" ? "text-[#F25A2B]" : ""}`} />
              <span>خانه</span>
            </button>

            <button
              onClick={() => handleNav(onGoProducts)}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                activePage === "products"
                  ? "bg-[#222A33] text-[#F6EBD3] border border-white/10"
                  : "text-[#8C949C] hover:text-white hover:bg-[#222A33]"
              }`}
            >
              <Grid className={`w-4 h-4 ${activePage === "products" ? "text-[#F25A2B]" : ""}`} />
              <span>محصولات</span>
            </button>

            <button
              onClick={() => handleNav(onOpenAbout)}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#8C949C] hover:text-white hover:bg-[#222A33] transition-colors cursor-pointer"
            >
              <Info className="w-4 h-4" />
              <span>درباره</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );

  return (
    <header className="relative z-30 w-full">
      {/* Spacer for fixed mobile header */}
      <div className="h-11 sm:hidden" />
      {mobileFixedHeader}

      {/* Desktop / Tablet Header (sm and above) */}
      <div className="hidden sm:flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2 p-1.5 pr-3 pl-2 bg-[#182028]/85 backdrop-blur-md border border-[#2B343D]/90 rounded-full shadow-xl shadow-black/30 hover:border-[#3A4552] transition-colors">
          {/* Brand Mark (ASN) */}
          <div
            onClick={onBrandClick || onGoHome}
            className="flex items-center gap-2 pl-1.5 text-xs font-bold tracking-wider text-[#F6EBD3] hover:text-white cursor-pointer group transition-colors"
            title="صفحه اصلی ASN"
          >
            <span className="relative inline-block h-[18px] w-[18px] rounded-full border-[1.5px] border-[#F25A2B] transition-transform duration-300 group-hover:scale-110">
              <i className="absolute left-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
              <i className="absolute right-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
            </span>
            <span className="font-extrabold tracking-wider">ASN</span>
          </div>

          <span className="h-3.5 w-px bg-[#2B343D]" />

          {/* Navigation Menu */}
          <nav className="flex items-center gap-1 text-[12px] font-medium">
            <button
              onClick={onGoHome}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                activePage === "hero"
                  ? "bg-[#222A33] text-[#F6EBD3] font-bold shadow-xs border border-white/10"
                  : "text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] group"
              }`}
              title="صفحه اصلی"
            >
              <Home
                className={`w-3.5 h-3.5 transition-colors ${
                  activePage === "hero"
                    ? "text-[#F25A2B]"
                    : "text-[#8C949C] group-hover:text-[#F25A2B]"
                }`}
              />
              <span>خانه</span>
            </button>

            <button
              onClick={onGoProducts}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-xs ${
                activePage === "products"
                  ? "bg-[#222A33] text-[#F6EBD3] font-bold border border-white/10"
                  : "text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] group"
              }`}
              title="مشاهده همه محصولات"
            >
              <Grid
                className={`w-3.5 h-3.5 transition-colors ${
                  activePage === "products"
                    ? "text-[#F25A2B]"
                    : "text-[#8C949C] group-hover:text-[#F25A2B]"
                }`}
              />
              <span className="font-semibold">محصولات</span>
            </button>

            <button
              onClick={onOpenAbout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
              title="درباره ASN"
            >
              <Info className="w-3.5 h-3.5 text-[#8C949C] group-hover:text-[#F25A2B] transition-colors" />
              <span>درباره</span>
            </button>

            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
              title="مشاهده سبد خرید"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#8C949C] group-hover:text-[#F25A2B] transition-colors" />
              <span>سبد خرید</span>
              {cartCount > 0 && (
                <span className="flex items-center justify-center min-w-[17px] h-[17px] px-1 text-[10px] font-bold text-white bg-[#F25A2B] rounded-full leading-none shadow-xs group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={onOpenProfile}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
              title={user ? "پنل کاربری" : "ورود یا ثبت‌نام"}
            >
              <User
                className={`w-3.5 h-3.5 transition-colors ${
                  user ? "text-emerald-400" : "text-[#8C949C] group-hover:text-[#F25A2B]"
                }`}
              />
              <span className="max-w-[70px] truncate">
                {user ? user.name || "پروفایل" : "پروفایل"}
              </span>
            </button>
          </nav>
        </div>

        {rightSlot}
      </div>
    </header>
  );
}
