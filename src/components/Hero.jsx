import React, { useState, useEffect, useRef } from "react";
import { X, ShoppingBag, ShieldCheck, Zap, Sparkles, ChevronRight, ChevronLeft, Grid, Menu, FlaskConical, Award, Users, CheckCircle2, Home, Info, User } from "lucide-react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import ProductDetailPage from "./ProductDetailPage";
import { productRows } from "../data/products";

const heroSlideToProductId = {
  "01": "whey-2000",
  "02": "pre-workout-300",
  "03": "creatine-5000",
  "04": "bcaa-8000",
};

const productsData = {
  "01": {
    name: "وی ایزوله",
    number: "۲۰۰۰",
    image: "./whey-card.jpg",
    accentColor: "#F25A2B",
    feature1Title: "۱۰۰٪ پروتئین وی خالص",
    feature1Desc: "میکروفیلتراسیون جریان متقاطع سرد حاوی ۲۷ گرم پروتئین ایزوله خالص در هر سروینگ بدون قند و چربی.",
    feature2Title: "جذب و رهایش فوق‌سریع",
    feature2Desc: "فرمول پپتیدهای هیدرولیز شده مهندسی‌شده برای احتباس فوری نیتروژن و ریکاوری سریع بافت عضلانی پس از تمرین.",
    servings: "۶۵ سروینگ",
    netWeight: "۲۰۰۰ گرم"
  },
  "02": {
    name: "پری-ورک‌اوت",
    number: "۳۰۰",
    image: "./creatine-orange.jpg",
    accentColor: "#F25A2B",
    feature1Title: "ماتریکس تمرکز لیزری",
    feature1Desc: "دوز بالینی با ۳۰۰ میلی‌گرم کافئین خالص، ال-تیروزین و Alpha-GPC برای حداکثر برانگیختگی عصبی.",
    feature2Title: "فوران پمپ و اکسید نیتریک",
    feature2Desc: "۶۰۰۰ میلی‌گرم ال-سیترولین خالص در ترکیب با بتا-آلانین جهت پر بودن عضلات و جریان خون پرتوان.",
    servings: "۳۰ سروینگ",
    netWeight: "۴۲۰ گرم"
  },
  "03": {
    name: "کراتین",
    number: "۵۰۰۰",
    image: "./creatine-card.jpg",
    accentColor: "#F25A2B",
    feature1Title: "۱۰۰٪ میکرونیزه خالص",
    feature1Desc: "کراتین مونوهیدرات میکرونیزه با ۵ گرم در هر سروینگ، بدون طعم و حلالیت فوری در انواع نوشیدنی‌ها.",
    feature2Title: "استقامت و بازسازی ATP",
    feature2Desc: "بسته‌بندی ۴۰۰ گرمی با ۸۰ سروینگ جهت تقویت ریکاوری عضلانی و افزایش توان بین ست‌های سنگین تمرینی.",
    servings: "۸۰ سروینگ",
    netWeight: "۴۰۰ گرم"
  },
  "04": {
    name: "ماتریکس BCAA",
    number: "۸۰۰۰",
    image: "./creatine-orange.jpg",
    accentColor: "#F25A2B",
    feature1Title: "نسبت تخمیری ۲:۱:۱",
    feature1Desc: "لوسین، ایزولوسین و والین بر پایه تخمیر گیاهی با فراهمی زیستی فوری به همراه کمپلکس الکترولیت‌ها.",
    feature2Title: "سپر ضد کاتابولیک",
    feature2Desc: "سوخت حین تمرین بدون کربوهیدرات طراحی‌شده برای حفظ و محافظت از توده عضلانی در رژیم‌های کاهش چربی.",
    servings: "۵۰ سروینگ",
    netWeight: "۵۰۰ گرم"
  }
};

const slides = ["01", "02", "03", "04"];

export default function Hero({
  initialIndex = 0,
  onIndexChange,
  onProductChange,
  onNavigateToProducts,
  onOpenCart,
  cartCount = 0,
  onOpenAbout,
  onAddToCart,
  user = null,
  onOpenProfile,
}) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDiscoverOpen, setIsDiscoverOpen] = useState(false);
  const [selectedHeroProduct, setSelectedHeroProduct] = useState(null);
  const [infoModal, setInfoModal] = useState(null); // 'science' | 'quality' | 'athletes' | null

  const handleOpenHeroProductPage = () => {
    const targetId = heroSlideToProductId[slides[activeIndex]] || "creatine-5000";
    for (const row of productRows) {
      const found = row.items.find((item) => item.id === targetId);
      if (found) {
        setSelectedHeroProduct(found);
        return;
      }
    }
  };

  const handleGoHome = () => {
    if (activeIndex !== 0) {
      const enterY = -25;
      const exitY = 25;
      const exitTl = gsap.timeline({
        onComplete: () => {
          activeIndexRef.current = 0;
          setActiveIndex(0);
          if (onProductChange) onProductChange(productsData["01"].image);
          if (onIndexChange) onIndexChange(0);

          const enterTl = gsap.timeline({ defaults: { ease: "power3.out" } });
          enterTl
            .fromTo(titleRef.current, { y: enterY, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.45 })
            .fromTo(numberRef.current, { y: enterY * 0.8, opacity: 0, filter: "blur(5px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.4 }, "-=0.3")
            .fromTo(ctaRef.current, { y: enterY * 0.4, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, "-=0.2")
            .fromTo([feature1Ref.current, feature2Ref.current], { y: enterY * 0.5, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 }, "-=0.2");
        }
      });
      exitTl
        .to(titleRef.current, { y: exitY, opacity: 0, filter: "blur(5px)", duration: 0.18 })
        .to(numberRef.current, { y: exitY * 0.8, opacity: 0, filter: "blur(4px)", duration: 0.16 }, "-=0.1")
        .to(ctaRef.current, { y: exitY * 0.4, opacity: 0, duration: 0.14 }, "-=0.1")
        .to([feature1Ref.current, feature2Ref.current], { y: exitY * 0.5, opacity: 0, duration: 0.15, stagger: 0.03 }, "-=0.1");
    }
  };

  // GSAP typography animation targets
  const titleRef = useRef(null);
  const numberRef = useRef(null);
  const ctaRef = useRef(null);
  const feature1Ref = useRef(null);
  const feature2Ref = useRef(null);

  // Smooth two-phase animation state
  const [isExitingToProducts, setIsExitingToProducts] = useState(false);
  const [isEnteringFromProducts, setIsEnteringFromProducts] = useState(initialIndex > 0);

  // Refs to maintain robust state across re-renders and eliminate inertia double-scrolling
  const activeIndexRef = useRef(initialIndex);
  activeIndexRef.current = activeIndex;

  const isAnimatingRef = useRef(false);
  const lastWheelTimeRef = useRef(0);
  const mountTimeRef = useRef(Date.now());
  const isExitingToProductsRef = useRef(false);
  isExitingToProductsRef.current = isExitingToProducts;

  const active = slides[activeIndex];
  const currentProduct = productsData[active] || productsData["01"];

  // Ensure current product image is broadcasted on mount
  useEffect(() => {
    const prod = productsData[slides[initialIndex]] || productsData["01"];
    if (onProductChange && prod) {
      onProductChange(prod.image);
    }
  }, [initialIndex, onProductChange]);

  // Initial mount GSAP animation for hero typography
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { y: 36, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.65 }
      )
        .fromTo(
          numberRef.current,
          { y: 30, opacity: 0, filter: "blur(6px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6 },
          "-=0.42"
        )
        .fromTo(
          ctaRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48 },
          "-=0.3"
        )
        .fromTo(
          [feature1Ref.current, feature2Ref.current],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.52 },
          "-=0.25"
        );
    });

    return () => ctx.revert();
  }, []);

  // Turn off entering animation once completed
  useEffect(() => {
    if (isEnteringFromProducts) {
      const t = setTimeout(() => setIsEnteringFromProducts(false), 600);
      return () => clearTimeout(t);
    }
  }, [isEnteringFromProducts]);

  const handleTransitionToProducts = () => {
    if (isExitingToProductsRef.current) return;
    isExitingToProductsRef.current = true;
    setIsExitingToProducts(true);
    setTimeout(() => {
      if (onNavigateToProducts) {
        onNavigateToProducts(activeIndexRef.current);
      }
    }, 420);
  };

  // Wheel, Touch, and Key navigation with strict momentum/inertia protection
  useEffect(() => {
    let touchStartY = 0;

    const changeSlide = (dir) => {
      if (isExitingToProductsRef.current || isAnimatingRef.current) return;

      const currentIdx = activeIndexRef.current;

      if (dir === "down") {
        if (currentIdx >= slides.length - 1) {
          handleTransitionToProducts();
          return;
        }
      } else {
        if (currentIdx === 0) {
          return;
        }
      }

      isAnimatingRef.current = true;

      const exitY = dir === "down" ? -30 : 30;
      const enterY = dir === "down" ? 35 : -35;

      // GSAP Exit Timeline with directional awareness & blur
      const exitTl = gsap.timeline({
        onComplete: () => {
          const nextIndex =
            dir === "down"
              ? Math.min(slides.length - 1, currentIdx + 1)
              : Math.max(0, currentIdx - 1);

          activeIndexRef.current = nextIndex;
          setActiveIndex(nextIndex);

          const nextProduct = productsData[slides[nextIndex]];
          if (onProductChange && nextProduct) {
            onProductChange(nextProduct.image);
          }
          if (onIndexChange) {
            onIndexChange(nextIndex);
          }

          // GSAP Enter Timeline with Kinetic Typography & Stagger
          const enterTl = gsap.timeline({ defaults: { ease: "power3.out" } });

          enterTl
            .fromTo(
              titleRef.current,
              { y: enterY, opacity: 0, filter: "blur(8px)" },
              { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.52 }
            )
            .fromTo(
              numberRef.current,
              { y: enterY * 0.85, opacity: 0, filter: "blur(6px)" },
              { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.46 },
              "-=0.36"
            )
            .fromTo(
              ctaRef.current,
              { y: enterY * 0.45, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.38 },
              "-=0.25"
            )
            .fromTo(
              [feature1Ref.current, feature2Ref.current],
              { y: enterY * 0.5, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.42, stagger: 0.08 },
              "-=0.22"
            );
        },
      });

      exitTl
        .to(titleRef.current, { y: exitY, opacity: 0, filter: "blur(6px)", duration: 0.2, ease: "power2.in" })
        .to(numberRef.current, { y: exitY * 0.85, opacity: 0, filter: "blur(5px)", duration: 0.18, ease: "power2.in" }, "-=0.12")
        .to(ctaRef.current, { y: exitY * 0.4, opacity: 0, duration: 0.15, ease: "power2.in" }, "-=0.12")
        .to([feature1Ref.current, feature2Ref.current], {
          y: exitY * 0.5,
          opacity: 0,
          stagger: 0.03,
          duration: 0.16,
          ease: "power2.in",
        }, "-=0.12");

      // Lock against double-scroll for 850ms to swallow trackpad and mouse wheel inertia
      setTimeout(() => {
        isAnimatingRef.current = false;
      }, 850);
    };

    const handleWheel = (e) => {
      if (isMenuOpen || isDiscoverOpen || selectedHeroProduct || infoModal || isExitingToProductsRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return; // Swallow initial inertial events after view transition
      if (Math.abs(e.deltaY) < 25) return;

      const now = Date.now();
      if (isAnimatingRef.current || now - lastWheelTimeRef.current < 850) {
        return;
      }

      lastWheelTimeRef.current = now;
      if (e.deltaY > 0) {
        changeSlide("down");
      } else {
        changeSlide("up");
      }
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (isMenuOpen || isDiscoverOpen || selectedHeroProduct || infoModal || isExitingToProductsRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return;

      const now = Date.now();
      if (isAnimatingRef.current || now - lastWheelTimeRef.current < 850) {
        return;
      }

      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;

      if (Math.abs(diff) > 40) {
        lastWheelTimeRef.current = now;
        if (diff > 0) {
          changeSlide("down");
        } else {
          changeSlide("up");
        }
      }
    };

    const handleKeyDown = (e) => {
      if (isMenuOpen || isDiscoverOpen || selectedHeroProduct || infoModal || isExitingToProductsRef.current) return;

      const now = Date.now();
      if (isAnimatingRef.current || now - lastWheelTimeRef.current < 850) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        lastWheelTimeRef.current = now;
        changeSlide("down");
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        lastWheelTimeRef.current = now;
        changeSlide("up");
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen, isDiscoverOpen, selectedHeroProduct, infoModal, onProductChange, onIndexChange, onNavigateToProducts]);

  return (
    <section
      className={`relative z-10 grid grid-rows-[auto_1fr_auto] px-4 pb-8 pt-5 text-[#F6EBD3] sm:px-11 sm:pb-10 h-screen max-h-screen select-none flex-1 overflow-hidden transition-all duration-450 ease-out ${isExitingToProducts
        ? "-translate-y-14 opacity-0 blur-[2px] pointer-events-none"
        : isEnteringFromProducts
          ? "animate-in fade-in slide-in-from-top-12 duration-600 ease-out"
          : "opacity-100 translate-y-0"
        }`}
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      {/* Header (Row 1: auto) - Compact, Right-Oriented in RTL with Integrated Navigation Menu */}
      <header className="flex items-center justify-start z-30">
        <div className="inline-flex items-center gap-1 sm:gap-2 p-1.5 pr-3 pl-2 bg-[#182028]/85 backdrop-blur-md border border-[#2B343D]/90 rounded-full shadow-xl shadow-black/30 hover:border-[#3A4552] transition-colors">
          {/* Brand Mark (ASN) */}
          <div
            onClick={() => {
              if (activeIndex !== 0) {
                const enterY = -25;
                const exitY = 25;
                const exitTl = gsap.timeline({
                  onComplete: () => {
                    activeIndexRef.current = 0;
                    setActiveIndex(0);
                    if (onProductChange) onProductChange(productsData["01"].image);
                    if (onIndexChange) onIndexChange(0);

                    const enterTl = gsap.timeline({ defaults: { ease: "power3.out" } });
                    enterTl
                      .fromTo(titleRef.current, { y: enterY, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.45 })
                      .fromTo(numberRef.current, { y: enterY * 0.8, opacity: 0, filter: "blur(5px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.4 }, "-=0.3")
                      .fromTo(ctaRef.current, { y: enterY * 0.4, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, "-=0.2")
                      .fromTo([feature1Ref.current, feature2Ref.current], { y: enterY * 0.5, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.08 }, "-=0.2");
                  }
                });
                exitTl
                  .to(titleRef.current, { y: exitY, opacity: 0, filter: "blur(5px)", duration: 0.18 })
                  .to(numberRef.current, { y: exitY * 0.8, opacity: 0, filter: "blur(4px)", duration: 0.16 }, "-=0.1")
                  .to(ctaRef.current, { y: exitY * 0.4, opacity: 0, duration: 0.14 }, "-=0.1")
                  .to([feature1Ref.current, feature2Ref.current], { y: exitY * 0.5, opacity: 0, duration: 0.15, stagger: 0.03 }, "-=0.1");
              }
            }}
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
              onClick={handleGoHome}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#222A33] text-[#F6EBD3] font-bold shadow-xs border border-white/10 transition-all duration-200 cursor-pointer"
              title="صفحه اصلی"
            >
              <Home className="w-3.5 h-3.5 text-[#F25A2B]" />
              <span>خانه</span>
            </button>

            {/* ۲. محصولات */}
            <button
              onClick={handleTransitionToProducts}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#222A33] transition-all duration-200 cursor-pointer group shadow-xs"
              title="مشاهده همه محصولات"
            >
              <Grid className="w-3.5 h-3.5 text-[#8C949C] group-hover:text-[#F25A2B] transition-colors" />
              <span className="font-semibold">محصولات</span>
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
      </header>

      {/* Main Content Area (Row 2: 1fr) */}
      <div className="flex items-end pb-2 sm:items-center my-auto text-right">
        {/* Product Headline & CTA with silky smooth GSAP motion */}
        <div className="space-y-6 max-w-xl">
          <div>
            <h1 className="m-0 text-[clamp(44px,8vw,86px)] font-black leading-[1.05] tracking-tight">
              <span ref={titleRef} className="block">{currentProduct.name}</span>
              <span ref={numberRef} className="block font-light text-[#E8DCC2] tracking-normal">{currentProduct.number}</span>
            </h1>
          </div>

          <div ref={ctaRef} className="flex items-center gap-4">
            <button
              onClick={handleOpenHeroProductPage}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F25A2B] px-8 py-3 text-[12px] font-bold text-white hover:bg-[#ff6938] hover:shadow-lg hover:shadow-[#F25A2B]/30 active:scale-95 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6EBD3] cursor-pointer"
            >
              <span>مشاهده مشخصات</span>
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleTransitionToProducts}
              className="hidden sm:inline-flex items-center gap-2 text-[12px] font-semibold text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer py-3"
            >
              <span>مشاهده کاتالوگ</span>
              <span>↓</span>
            </button>
          </div>
        </div>
      </div>

      {/* Details / Footer Section (Row 3: auto) - Mirrored for RTL */}
      <footer className="grid gap-5 sm:mr-[14vw] sm:ml-0 sm:max-w-[560px] sm:grid-cols-2 sm:gap-12 mt-6 text-right">
        <div ref={feature1Ref} className="border-r-2 border-[#2B343D] pr-3 sm:border-0 sm:pr-0">
          <h3 className="mb-1 text-xs font-black tracking-wide text-[#F6EBD3]">
            {currentProduct.feature1Title}
          </h3>
          <p className="text-[11px] leading-[1.8] text-[#8C949C]">
            {currentProduct.feature1Desc}
          </p>
        </div>
        <div ref={feature2Ref} className="border-r-2 border-[#2B343D] pr-3 sm:border-0 sm:pr-0">
          <h3 className="mb-1 text-xs font-black tracking-wide text-[#F6EBD3]">
            {currentProduct.feature2Title}
          </h3>
          <p className="text-[11px] leading-[1.8] text-[#8C949C]">
            {currentProduct.feature2Desc}
          </p>
        </div>
      </footer>

      {/* Social Vertical Bar - positioned on left in RTL */}
      <div className="absolute left-4 top-1/2 hidden -translate-y-1/2 rotate-180 items-center gap-2.5 text-[10px] tracking-wider text-[#8C949C] [writing-mode:vertical-rl] sm:flex">
        <a href="#facebook" className="hover:text-[#F6EBD3] transition-colors">فیسبوک</a>
        <b className="h-[22px] w-px bg-[#F25A2B]" />
        <a href="#twitter" className="hover:text-[#F6EBD3] transition-colors">توییتر</a>
        <b className="h-[22px] w-px bg-[#F25A2B]" />
        <a href="#instagram" className="hover:text-[#F6EBD3] transition-colors">اینستاگرام</a>
      </div>

      {/* Slide-out Menu Overlay with Framer Motion AnimatePresence (Opens from Left in RTL) */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex justify-start bg-black/70 backdrop-blur-sm"
            dir="rtl"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="w-full max-w-sm h-full bg-[#182028] border-r border-[#2B343D] p-8 flex flex-col justify-between shadow-2xl text-right"
              style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#2B343D]">
                  <div className="flex items-center gap-2.5 text-[15px] font-bold text-[#F6EBD3]">
                    <span className="relative inline-block h-[22px] w-[22px] rounded-full border-[1.5px] border-[#F6EBD3]">
                      <i className="absolute left-[5px] top-[8px] h-[3px] w-[3px] rounded-full bg-[#F6EBD3]" />
                      <i className="absolute right-[5px] top-[8px] h-[3px] w-[3px] rounded-full bg-[#F6EBD3]" />
                    </span>
                    آزمایشگاه‌های تخصصی ASN
                  </div>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-1 text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer"
                    aria-label="بستن منو"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-3 text-sm font-semibold text-[#8C949C]">
                  {/* ۱. خانه */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleGoHome();
                    }}
                    className="text-start hover:text-[#F6EBD3] hover:-translate-x-1 transition-all flex items-center justify-between group py-2 cursor-pointer border-b border-[#2B343D]/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <Home className="w-4 h-4 text-[#F25A2B]" />
                      <span>خانه</span>
                    </div>
                    <span className="text-[#8C949C]">←</span>
                  </button>

                  {/* ۲. محصولات */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleTransitionToProducts();
                    }}
                    className="text-start hover:text-[#F6EBD3] hover:-translate-x-1 transition-all flex items-center justify-between group py-2 cursor-pointer border-b border-[#2B343D]/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <Grid className="w-4 h-4 text-[#F25A2B]" />
                      <span className="text-[#F6EBD3] font-bold">محصولات</span>
                    </div>
                    <span className="text-[#F25A2B]">←</span>
                  </button>

                  {/* ۳. درباره */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (onOpenAbout) onOpenAbout("about");
                      else setInfoModal("science");
                    }}
                    className="text-start hover:text-[#F6EBD3] hover:-translate-x-1 transition-all flex items-center justify-between group py-2 cursor-pointer border-b border-[#2B343D]/50"
                  >
                    <div className="flex items-center gap-2.5">
                      <Info className="w-4 h-4 text-[#F25A2B]" />
                      <span>درباره ASN</span>
                    </div>
                    <span className="text-[#8C949C]">←</span>
                  </button>

                  {/* ۴. سبد خرید */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      if (onOpenCart) onOpenCart();
                    }}
                    className="text-start hover:text-[#F6EBD3] hover:-translate-x-1 transition-all flex items-center justify-between group py-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <ShoppingBag className="w-4 h-4 text-[#F25A2B]" />
                      <span>سبد خرید</span>
                    </div>
                    {cartCount > 0 ? (
                      <span className="px-2 py-0.5 text-xs font-bold text-white bg-[#F25A2B] rounded-full">
                        {cartCount}
                      </span>
                    ) : (
                      <span className="text-[#8C949C]">←</span>
                    )}
                  </button>
                </nav>
              </div>

              <div className="pt-6 border-t border-[#2B343D] text-xs text-[#8C949C] space-y-2">
                <p className="tracking-wide text-[#F6EBD3] font-bold">تضمین ۱۰۰٪ خلوص و اصالت</p>
                <p className="leading-relaxed">دارای گواهینامه Informed-Sport و ۳ مرحله تست مستقل آزمایشگاهی.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discover Product Drawer / Modal with Framer Motion AnimatePresence */}
      <AnimatePresence>
        {isDiscoverOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            dir="rtl"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ type: "spring", damping: 25, stiffness: 320 }}
              className="w-full max-w-xl bg-gradient-to-br from-[#1A222B] to-[#161D25] border border-[#2B343D] p-6 sm:p-8 rounded-xl shadow-2xl text-[#F6EBD3] relative text-right"
              style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
            >
              <button
                onClick={() => setIsDiscoverOpen(false)}
                className="absolute top-5 left-5 text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                aria-label="بستن پنجره"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold mb-2">
                <Sparkles className="w-4 h-4" />
                <span>مشخصات و ترکیبات محصول</span>
              </div>

              <h2 className="text-3xl font-black tracking-tight text-white mb-1">
                {currentProduct.name} <span className="font-light text-[#F25A2B]">{currentProduct.number}</span>
              </h2>

              <p className="text-xs text-[#8C949C] mb-6">
                ماتریکس میکرونیزه درجه دارویی — فاقد مواد پرکننده، ناخالصی و رنگ‌های مصنوعی.
              </p>

              {/* Spec Highlights Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                  <div className="text-[10px] text-[#8C949C]">اندازه هر سروینگ</div>
                  <div className="text-base font-bold text-white mt-0.5">۵.۰ گرم خالص</div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                  <div className="text-[10px] text-[#8C949C]">تعداد کل سروینگ</div>
                  <div className="text-base font-bold text-white mt-0.5">{currentProduct.servings}</div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                  <div className="text-[10px] text-[#8C949C]">درجه دانه‌بندی مش</div>
                  <div className="text-base font-bold text-emerald-400 mt-0.5">مش ۲۰۰ میکرونیزه</div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                  <div className="text-[10px] text-[#8C949C]">استاندارد آزمایشگاهی</div>
                  <div className="text-base font-bold text-white mt-0.5">تایید شده HPLC خلوص ۹۹.۹٪</div>
                </div>
              </div>

              {/* Key Advantages */}
              <div className="space-y-2 mb-6 text-xs text-[#8C949C]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F25A2B]" />
                  <span>دارای گواهینامه عاری از مواد ممنوعه برای ورزشکاران حرفه‌ای و المپیک</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#F25A2B]" />
                  <span>حلالیت آنی در آب خنک، آبمیوه و انواع شیک‌های پروتئینی</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#2B343D]">
                <button
                  onClick={() => {
                    if (onAddToCart) {
                      onAddToCart({
                        id: `hero-${currentKey}`,
                        title: `${currentProduct.name} ${currentProduct.number}`,
                        subtitle: currentProduct.feature1Title,
                        price: "۲,۴۰۰,۰۰۰ تومان",
                        priceNum: 2400000,
                        image: currentProduct.image
                      });
                    }
                    setIsDiscoverOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F25A2B] hover:bg-[#ff6938] text-white py-3 px-6 text-xs font-bold tracking-wider rounded-xs transition-all shadow-lg shadow-[#F25A2B]/20 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ثبت سفارش آنلاین — ۲,۴۰۰,۰۰۰ تومان</span>
                </button>
                <button
                  onClick={() => setIsDiscoverOpen(false)}
                  className="py-3 px-6 text-xs font-medium text-[#8C949C] hover:text-white bg-[#222A33] rounded-xs transition-colors cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </motion.div>
          </motion.div>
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
                    handleTransitionToProducts();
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
      {/* Product Detail Page when clicking "مشاهده مشخصات" */}
      <AnimatePresence>
        {selectedHeroProduct && (
          <ProductDetailPage
            product={selectedHeroProduct}
            category={productRows.find((row) =>
              row.items.some((item) => item.id === selectedHeroProduct.id)
            )}
            onClose={() => setSelectedHeroProduct(null)}
            onSelectProduct={(prod) => setSelectedHeroProduct(prod)}
            onAddToCart={onAddToCart}
            onOpenCart={onOpenCart}
            cartCount={cartCount}
            user={user}
            onOpenProfile={onOpenProfile}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
