import React, { useState, useEffect, useRef } from "react";
import ProductCard from "./ProductCard";
import ProductDetailPage from "./ProductDetailPage";
import Footer from "./Footer";
import { productRows } from "../data/products";
import { ArrowRight, Sparkles, ChevronLeft, ShoppingBag, X, Check, Grid, FlaskConical, Award, Users, CheckCircle2, ShieldCheck, Home, Info, User } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ProductsSection({
  onBackToHero,
  onOpenCart,
  cartCount = 0,
  onOpenAbout,
  onAddToCart,
  user = null,
  onOpenProfile,
}) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategoryModal, setActiveCategoryModal] = useState(null);
  const [infoModal, setInfoModal] = useState(null); // 'science' | 'quality' | 'athletes' | null
  const [isExiting, setIsExiting] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Refs to prevent inertia leaks between views
  const isExitingRef = useRef(false);
  isExitingRef.current = isExiting;
  const lastWheelTimeRef = useRef(0);
  const mountTimeRef = useRef(Date.now());

  useEffect(() => {
    const t = setTimeout(() => setIsMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  const handleExitBackToHero = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsExiting(true);
    setTimeout(() => {
      if (onBackToHero) onBackToHero();
    }, 380);
  };

  // Return to Hero when user scrolls up at the very top of products page
  useEffect(() => {
    let touchStartY = 0;
    let touchStartScrollY = 0;

    const getScrollTop = () =>
      window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;

    const handleWheel = (e) => {
      if (selectedProduct || activeCategoryModal || infoModal || isExitingRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return; // Ignore initial inertial momentum from Hero
      if (getScrollTop() <= 10 && e.deltaY < -30) {
        const now = Date.now();
        if (now - lastWheelTimeRef.current < 1000) return;
        lastWheelTimeRef.current = now;
        handleExitBackToHero();
      }
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
      touchStartScrollY = getScrollTop();
    };

    const handleTouchMove = (e) => {
      if (selectedProduct || activeCategoryModal || infoModal || isExitingRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return;
      const currentY = e.touches[0].clientY;
      const diff = currentY - touchStartY;
      if (touchStartScrollY <= 12 && getScrollTop() <= 12 && diff > 45) {
        const now = Date.now();
        if (now - lastWheelTimeRef.current < 1000) return;
        lastWheelTimeRef.current = now;
        handleExitBackToHero();
      }
    };

    const handleTouchEnd = (e) => {
      if (selectedProduct || activeCategoryModal || infoModal || isExitingRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return;
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchEndY - touchStartY;
      if (touchStartScrollY <= 12 && getScrollTop() <= 12 && diff > 45) {
        const now = Date.now();
        if (now - lastWheelTimeRef.current < 1000) return;
        lastWheelTimeRef.current = now;
        handleExitBackToHero();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [selectedProduct, activeCategoryModal, infoModal]);

  return (
    <div
      className={`relative z-10 w-full min-h-screen px-4 py-8 sm:px-8 lg:px-12 flex flex-col justify-between transition-all duration-450 ease-out ${isExiting
          ? "opacity-0 translate-y-16 blur-[2px] pointer-events-none"
          : !isMounted
            ? "opacity-0 translate-y-12"
            : "opacity-100 translate-y-0"
        }`}
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      {/* Top Bar Navigation */}
      <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2B343D]/80">
        <div className="flex items-center flex-wrap gap-3">
          {/* Integrated Header Menu */}
          <div className="inline-flex items-center gap-1 sm:gap-2 p-1.5 pr-3 pl-2 bg-[#182028]/85 backdrop-blur-md border border-[#2B343D]/90 rounded-full shadow-xl shadow-black/30 hover:border-[#3A4552] transition-colors">
            {/* Brand Mark (ASN) */}
            <div
              onClick={handleExitBackToHero}
              className="flex items-center gap-2 pl-1.5 text-xs font-bold tracking-wider text-[#F6EBD3] hover:text-white cursor-pointer group transition-colors"
              title="صفحه اصلی ASN"
            >
              <span className="relative inline-block h-[18px] w-[18px] rounded-full border-[1.5px] border-[#F25A2B] transition-transform duration-300 group-hover:scale-110">
                <i className="absolute left-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
                <i className="absolute right-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
              </span>
              <span className="font-extrabold tracking-wider">ASN</span>
            </div>

            {/* Subtle Vertical Divider */}
            <span className="h-3.5 w-px bg-[#2B343D]" />

            {/* Navigation Menu */}
            <nav className="flex items-center gap-1 text-[11px] sm:text-[12px] font-medium">
              {/* ۱. خانه */}
              <button
                onClick={handleExitBackToHero}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
                title="بازگشت به خانه"
              >
                <Home className="w-3.5 h-3.5 text-[#8C949C] group-hover:text-[#F25A2B] transition-colors" />
                <span>خانه</span>
              </button>

              {/* ۲. محصولات (فعال) */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#222A33] text-[#F6EBD3] font-bold border border-white/10 transition-all duration-200 cursor-pointer group shadow-xs"
                title="صفحه محصولات (فعال)"
              >
                <Grid className="w-3.5 h-3.5 text-[#F25A2B]" />
                <span>محصولات</span>
              </button>

              {/* ۳. درباره */}
              <button
                onClick={() => (onOpenAbout ? onOpenAbout("about") : setInfoModal("science"))}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
                title="درباره ASN و پژوهش‌ها"
              >
                <Info className="w-3.5 h-3.5 text-[#8C949C] group-hover:text-[#F25A2B] transition-colors" />
                <span>درباره</span>
              </button>

              {/* ۴. سبد خرید */}
              <button
                onClick={onOpenCart}
                className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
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

              {/* ۵. پروفایل */}
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group"
                title={user ? "پنل کاربری" : "ورود یا ثبت‌نام"}
              >
                <User className={`w-3.5 h-3.5 transition-colors ${user ? "text-emerald-400" : "text-[#8C949C] group-hover:text-[#F25A2B]"}`} />
                <span className="max-w-[70px] truncate">{user ? (user.name || "پروفایل") : "پروفایل"}</span>
              </button>
            </nav>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#8C949C]">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="hidden sm:inline">۵ لاین تخصصی • ۲۵ فرمولاسیون بالینی</span>
        </div>
      </header>

      {/* Main Catalog Header */}
      <div className="py-6 sm:py-8 max-w-[1020px] mx-auto w-full text-right">
        <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] text-[#F25A2B] uppercase mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>کاتالوگ جامع محصولات</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-[#F6EBD3]">
          خزانه فرمولاسیون‌ها <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#FB6800] to-[#E85400]">بر اساس دسته‌بندی</span>
        </h1>
        <p className="mt-1.5 text-xs text-[#8C949C] max-w-xl leading-relaxed">
          ۵ دسته‌بندی متمایز در ردیف‌های ۵ تایی، هر یک با دوزهای بالینی استاندارد و گواهینامه‌های خلوص آزمایشگاهی.
        </p>
      </div>

      {/* 5 DISTINCT ROWS (EACH ROW HAS 5 CARDS AND A "SEE MORE" BUTTON ABOVE IT) */}
      <div className="space-y-10 sm:space-y-12 mb-16 max-w-[1020px] mx-auto w-full">
        {productRows.map((row, rowIdx) => (
          <section key={row.id} className="relative">
            {/* Row Header with Category Title & "See more" Button */}
            <div className="flex items-center justify-between pb-2.5 mb-3.5 border-b border-[#2B343D]/70">
              <div className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F25A2B]/10 border border-[#F25A2B]/30 text-[#F25A2B] text-[11px] font-sans font-bold">
                  ۰{rowIdx + 1}
                </span>
                <div>
                  <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-[#F6EBD3]">
                    {row.title}
                  </h2>
                  <p className="text-[10px] text-[#8C949C] mt-0.5 line-clamp-1">
                    {row.tagline}
                  </p>
                </div>
              </div>

              {/* SEE MORE BUTTON ABOVE EACH ROW */}
              <button
                onClick={() => setActiveCategoryModal(row)}
                className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#182028] border border-[#2B343D] text-[10px] font-bold tracking-wide text-[#F25A2B] hover:bg-[#F25A2B] hover:text-white hover:border-[#F25A2B] transition-all cursor-pointer shadow-sm shadow-black/20"
              >
                <span>مشاهده بیشتر</span>
                <span className="transition-transform group-hover:-translate-x-0.5">←</span>
              </button>
            </div>

            {/* 5 Cards in this Row - Compact, Tight Spacing */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3 justify-items-center">
              {row.items.map((prod) => (
                <ProductCard
                  key={prod.id}
                  image={prod.image}
                  title={prod.title}
                  subtitle={prod.subtitle}
                  price={prod.price}
                  onSelect={() => setSelectedProduct(prod)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Store Footer */}
      <Footer />

      {/* Category "See More" Detail Drawer/Modal */}
      {activeCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200" dir="rtl">
          <div
            className="w-full max-w-2xl bg-gradient-to-br from-[#1C252E] to-[#161D25] border border-[#2B343D] p-6 sm:p-8 rounded-2xl shadow-2xl text-[#F6EBD3] relative animate-in zoom-in-95 duration-200 text-right"
            style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          >
            <button
              onClick={() => setActiveCategoryModal(null)}
              className="absolute top-5 left-5 text-[#8C949C] hover:text-white transition-colors cursor-pointer"
              aria-label="بستن پنجره"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.15em] text-[#F25A2B] uppercase mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>نمای کلی لاین تخصصی</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {activeCategoryModal.title}
            </h3>
            <p className="text-xs text-[#8C949C] mb-6">
              {activeCategoryModal.tagline}
            </p>

            {/* List of 5 items inside category */}
            <div className="space-y-3 max-h-[50vh] overflow-y-auto pl-1">
              {activeCategoryModal.items.map((prod) => (
                <div
                  key={prod.id}
                  onClick={() => {
                    setActiveCategoryModal(null);
                    setSelectedProduct(prod);
                  }}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#161D25] border border-[#2B343D] hover:border-[#F25A2B]/60 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <img src={prod.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-black/40" />
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#F25A2B] transition-colors">
                        {prod.title.join(" ")}
                      </h4>
                      <p className="text-[11px] text-[#8C949C]">{prod.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#F25A2B]">{prod.price}</span>
                    <ChevronLeft className="w-4 h-4 text-[#8C949C] group-hover:-translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 mt-5 border-t border-[#2B343D] flex justify-end">
              <button
                onClick={() => setActiveCategoryModal(null)}
                className="py-2.5 px-6 text-xs font-semibold tracking-wider text-[#8C949C] hover:text-white bg-[#222A33] rounded-lg transition-colors cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Page (Pepsi-inspired editorial showcase) */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            category={productRows.find((row) =>
              row.items.some((item) => item.id === selectedProduct.id)
            )}
            onClose={() => setSelectedProduct(null)}
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onAddToCart={(item) => {
              if (onAddToCart) onAddToCart(item);
            }}
            onOpenCart={onOpenCart}
            cartCount={cartCount}
            user={user}
            onOpenProfile={onOpenProfile}
          />
        )}
      </AnimatePresence>

      {/* Information Modals (Science, Quality, Athletes) with Framer Motion */}
      <AnimatePresence>
        {infoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setInfoModal(null)}
            dir="rtl"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 14 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-gradient-to-br from-[#1A222B] to-[#161D25] border border-[#2B343D] p-6 sm:p-8 rounded-xl shadow-2xl text-[#F6EBD3] relative text-right"
              style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
            >
              <button
                onClick={() => setInfoModal(null)}
                className="absolute top-5 left-5 text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                aria-label="بستن پنجره"
              >
                <X className="w-5 h-5" />
              </button>

              {infoModal === "science" && (
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold mb-2">
                    <FlaskConical className="w-4 h-4" />
                    <span>ماتریکس بیومولکولی ASN</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
                    دانش، فناوری و پژوهش‌های ما
                  </h2>
                  <p className="text-xs text-[#8C949C] mb-6 leading-relaxed">
                    مهندسی‌شده بر پایه فیزیولوژی سلولی. ما از فیلتراسیون جریان متقاطع سرد و استخراج آنزیمی پپتیدها برای بیشترین فراهمی زیستی بهره می‌بریم.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F25A2B]" />
                        میکروفیلتراسیون سرد زیر صفر درجه
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        فرآوری شده در دمای زیر ۴ درجه سانتی‌گراد جهت حفظ پیوندهای پپتیدی و ایمونوگلوبولین‌ها بدون هرگونه تخریب حرارتی.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F25A2B]" />
                        پخش‌پذیری با مش ۲۰۰ میکرونیزه
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        کاهش ابعاد ذرات به مقیاس میکرونی جهت حلالیت برق‌آسا در مایعات خنک بدون ته‌نشینی یا چسبندگی.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F25A2B]" />
                        احتباس آنزیمی نیتروژن عضلانی
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        پپتیدهای زنجیره‌کوتاه هیدرولیز شده که فرآیند گوارش طولانی را میانبر زده و مستقیماً جذب بافت‌های عضلانی می‌شوند.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {infoModal === "quality" && (
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold mb-2">
                    <Award className="w-4 h-4" />
                    <span>استاندارد طلایی تایید اصالت</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
                    تضمین کیفیت و خلوص آزمایشگاهی
                  </h2>
                  <p className="text-xs text-[#8C949C] mb-6 leading-relaxed">
                    بدون کوچک‌ترین مصالحه در خلوص مواد اولیه. تمامی پارت‌ها تحت ۳ لایه آزمایش خلوص‌سنجی HPLC و استانداردهای ضددوپینگ جهانی قرار می‌گیرند.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        منطبق بر مقررات وادا (WADA) و Informed-Sport
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        غربالگری دقیق بیش از ۲۸۰ ماده ممنوعه توسط آزمایشگاه‌های LGC انگلستان، مورد اعتماد ورزشکاران المپیک در سراسر جهان.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        سنجش دوز با دقت ۹۹.۹٪ با کروماتوگرافی HPLC
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        تضمین انطباق کامل گرم‌به‌گرم مواد موثره درج‌شده بر روی بسته‌بندی با پودر یا کپسول داخل محصول.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        اتاق‌های تمیز با گواهینامه‌های رسمی cGMP و NSF
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        تولید انحصاری در اتاق‌های تمیز تحت کنترل دمایی و رطوبتی با فیلتراسیون هوای HEPA و نظارت دقیق میکروبیولوژیک.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {infoModal === "athletes" && (
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold mb-2">
                    <Users className="w-4 h-4" />
                    <span>فهرست ورزشکاران نخبه و قهرمانان</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
                    ورزشکاران و سفیران ASN
                  </h2>
                  <p className="text-xs text-[#8C949C] mb-6 leading-relaxed">
                    از سکوهای جهانی تا میدان‌های سنگین رقابت، ASN سوخت‌رسان رکوردداران جهان، نیروهای تاکتیکال و قهرمانان فیزیک است.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <div className="text-[10px] text-[#F25A2B] font-bold">دو و میدانی المپیک</div>
                      <div className="text-sm font-bold text-white mt-0.5">تیم‌های سرعت و پرش</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">تولید توان انفجاری با کراتین ۵۰۰۰ و بتا-آلانین خالص.</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <div className="text-[10px] text-[#F25A2B] font-bold">لیگ حرفه‌ای IFBB Pro</div>
                      <div className="text-sm font-bold text-white mt-0.5">قهرمانان فیزیک و بدنسازی</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">حفظ عضلات خشک با ۱۰۰٪ پروتئین وی ایزوله فیلتر سرد.</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <div className="text-[10px] text-[#F25A2B] font-bold">تمرینات تاکتیکال و استقامتی</div>
                      <div className="text-sm font-bold text-white mt-0.5">عملیات ویژه و رویدادهای Hyrox</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">استقامت تنفسی و عضلانی بالا با پمپ قبل تمرین و الکترولیت‌ها.</p>
                    </div>
                    <div className="p-3 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <div className="text-[10px] text-[#F25A2B] font-bold">ورزش‌های رزمی و مبارزه‌ای</div>
                      <div className="text-sm font-bold text-white mt-0.5">MMA و گرپلینگ</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">ریکاوری فوری درون‌تمرینی با ماتریکس BCAA نسبت ۲:۱:۱.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#2B343D]">
                <button
                  onClick={() => {
                    setInfoModal(null);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F25A2B] hover:bg-[#ff6938] text-white py-2.5 px-5 text-xs font-bold tracking-wider rounded-xs transition-all shadow-md shadow-[#F25A2B]/20 cursor-pointer"
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>مشاهده فرمولاسیون‌ها</span>
                </button>
                <button
                  onClick={() => setInfoModal(null)}
                  className="py-2.5 px-5 text-xs font-semibold tracking-wider text-[#8C949C] hover:text-white bg-[#222A33] rounded-xs transition-colors cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
