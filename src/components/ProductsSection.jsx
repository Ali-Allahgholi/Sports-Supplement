import React, { useState, useEffect, useRef } from "react";
import ProductCard from "./ProductCard";
import { ArrowRight, Sparkles, ChevronLeft, ShoppingBag, X, Check, Grid, FlaskConical, Award, Users, CheckCircle2, ShieldCheck, Home, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const productRows = [
  {
    id: "creatine",
    title: "سری کراتین",
    tagline: "ماتریکس بازسازی ATP سلولی و قدرت انفجاری عضلات",
    items: [
      {
        id: "creatine-5000",
        image: "./creatine-card.jpg",
        title: ["کراتین", "۵۰۰۰"],
        subtitle: "۱۰۰٪ میکرونیزه خالص دارویی",
        tags: ["۵ گرم در هر سرو", "۸۰ سروینگ", "بدون طعم"],
        price: "۳۹.۹۹ $",
        desc: "کراتین مونوهیدرات با گرید دارویی و تاییدیه HPLC مهندسی‌شده برای بازسازی حداکثری ATP، افزایش توان و هیدراتاسیون سریع سلولی درون‌تمرینی."
      },
      {
        id: "creatine-hcl",
        image: "./creatine-card.jpg",
        title: ["کراتین", "HCL ۲۰۰۰"],
        subtitle: "هیدروکلراید متمرکز",
        tags: ["۲ گرم در هر سرو", "۷۵ سروینگ", "بدون احتباس آب و نفخ"],
        price: "۳۸.۹۹ $",
        desc: "کراتین هیدروکلراید میکرودوز با حلالیت مولکولی فوق‌العاده بالا و بدون هرگونه ناراحتی گوارشی یا احتباس آب زیرپوستی."
      },
      {
        id: "creatine-creapure",
        image: "./creatine-card.jpg",
        title: ["کرامپور", "گلد آلمان"],
        subtitle: "سنتز خالص دارویی آلمان",
        tags: ["خلوص ۹۹.۹۹٪", "۱۰۰ سروینگ", "ساخت آلمان"],
        price: "۴۴.۹۹ $",
        desc: "خالص‌ترین فرم Creapure در جهان، سنتز شده تحت سخت‌گیرانه‌ترین استانداردهای دارویی برای بارگیری فسفوکراتین فوق خالص."
      },
      {
        id: "creatine-chelate",
        image: "./creatine-card.jpg",
        title: ["مگناپاور", "کلات منیزیم"],
        subtitle: "کراتین پیوندخورده با منیزیم",
        tags: ["فرم کلاته", "۶۰ سروینگ", "تقویت الکترولیت"],
        price: "۴۱.۹۹ $",
        desc: "کراتین پتنت‌شده MagnaPower متصل به منیزیم فعال جهت افزایش مسیرهای جذب و انقباضات پرتوان عضلانی."
      },
      {
        id: "creatine-complex",
        image: "./creatine-card.jpg",
        title: ["تری-کراتین", "ماتریکس"],
        subtitle: "فوران کراتین سه‌مسیره",
        tags: ["۳ فرم ترکیبی", "۵۰ سروینگ", "حجم‌دهنده سلولی"],
        price: "۴۵.۹۹ $",
        desc: "ماتریکس سینرژیک سه‌فازی کراتین ترکیبی از مونوهیدرات، مالات و نیترات جهت رهایش ارگوژنیک پایدار در طول تمرین."
      }
    ]
  },
  {
    id: "whey",
    title: "سری پروتئین وی",
    tagline: "پپتیدهای فیلتر سرد خالص و احتباس سریع نیتروژن",
    items: [
      {
        id: "whey-2000",
        image: "./whey-card.jpg",
        title: ["وی ایزوله", "۲۰۰۰"],
        subtitle: "ایزوله خالص میکروفیلتر سرد",
        tags: ["۲۷ گرم پروتئین", "۶۵ سروینگ", "بدون قند و چربی"],
        price: "۶۴.۹۹ $",
        desc: "پروتئین وی ایزوله خالص میکروفیلتر شده با جریان متقاطع سرد با چربی و لاکتوز نزدیک به صفر و رهایش فوری نیتروژن پس از تمرین."
      },
      {
        id: "hydro-whey-2500",
        image: "./whey-card.jpg",
        title: ["هیدرو وی", "۲۵۰۰"],
        subtitle: "هیدرولیز شده آنزیمی",
        tags: ["۳۰ گرم پروتئین", "۵۵ سروینگ", "جذب فوق‌سریع"],
        price: "۶۹.۹۹ $",
        desc: "پیوندهای پپتیدی پیش‌هضم شده آنزیمی که جذب فوری به فیبرهای عضلانی تخلیه‌شده را تضمین می‌کنند."
      },
      {
        id: "casein-1800",
        image: "./whey-card.jpg",
        title: ["کازئین شبانه", "۱۸۰۰"],
        subtitle: "میسلار با رهایش آهسته ۸ ساعته",
        tags: ["۲۴ گرم پروتئین", "۶۰ سروینگ", "ضد کاتابولیک شبانه"],
        price: "۵۹.۹۹ $",
        desc: "کازئین میسلار طبیعی که رهایش پیوسته و تدریجی اسیدهای آمینه را در طول ۸ ساعت خواب شبانه فراهم می‌سازد."
      },
      {
        id: "mass-gainer-4500",
        image: "./whey-card.jpg",
        title: ["مس گینر", "۴۵۰۰"],
        subtitle: "کالری پاک از منابع کامل غذایی",
        tags: ["۵۰ گرم پروتئین", "۱۱۰۰ کالری", "کربوهیدرات پاک"],
        price: "۶۸.۹۹ $",
        desc: "گینر تمیز با چگالی بالا متشکل از آرد جو دوسر کامل، پودر سیب‌زمینی شیرین و ایزوله چندمرحله‌ای بدون شکر اضافی."
      },
      {
        id: "post-surge-protein",
        image: "./whey-card.jpg",
        title: ["پست سرج", "ماتریکس"],
        subtitle: "فرمول جامع پروتئین و گلیکوژن",
        tags: ["۳۵ گرم پروتئین", "۴۰ گرم کربوهیدرات", "الکترولیت‌ها"],
        price: "۵۴.۹۹ $",
        desc: "فرمول پس از تمرین همه کاره ترکیبی از ایزوله خالص، دکسترین حلقوی خوش‌جذب و پپتیدهای گلوتامین."
      }
    ]
  },
  {
    id: "energy",
    title: "سری پمپ، انرژی و قبل تمرین",
    tagline: "تمرکز ذهنی، گشادکننده عروق اکسید نیتریک و استقامت عضلانی",
    items: [
      {
        id: "pre-workout-300",
        image: "./creatine-orange.jpg",
        title: ["پری-ورک‌اوت", "۳۰۰"],
        subtitle: "ماتریکس تمرکز عصبی لیزری",
        tags: ["۳۰۰ م‌گ کافئین", "۶ گرم سیترولین", "۳۰ سروینگ"],
        price: "۴۴.۹۹ $",
        desc: "کاتالیزور قدرتمند حاوی ۳۰۰ میلی‌گرم کافئین طبیعی، Alpha-GPC، ال-تیروزین و ۶۰۰۰ میلی‌گرم ال-سیترولین خالص برای اوج انرژی."
      },
      {
        id: "pump-serum-zero",
        image: "./creatine-orange.jpg",
        title: ["پمپ سرم", "زیرو"],
        subtitle: "اکسید نیتریک فاقد محرک",
        tags: ["نیتروسیجین پتنت", "۴۰ سروینگ", "فاقد کافئین"],
        price: "۴۲.۹۹ $",
        desc: "فرمول اتساع عروقی بدون کافئین با Nitrosigine و گلیسرول HydroMax برای پمپ فوق‌العاده و رگ‌سازی عضلانی."
      },
      {
        id: "citrulline-6000",
        image: "./creatine-orange.jpg",
        title: ["سیترولین", "۶۰۰۰"],
        subtitle: "تخمیری مالات ۲:۱",
        tags: ["۶ گرم در هر سرو", "۶۰ سروینگ", "هایپرمیا عضلانی"],
        price: "۳۴.۹۹ $",
        desc: "ال-سیترولین مالات تخمیری با حداکثر دوز برای افزایش سطح آرژنین خون و اکسیژن‌رسانی بهتر به عضلات."
      },
      {
        id: "beta-alanine-3200",
        image: "./creatine-orange.jpg",
        title: ["بتا-آلانین", "۳۲۰۰"],
        subtitle: "بافر اسید لاکتیک CarnoSyn",
        tags: ["۳.۲ گرم در سرو", "۹۰ سروینگ", "کارنوزین خالص"],
        price: "۳۲.۹۹ $",
        desc: "بتا-آلانین دارای تاییدیه CarnoSyn طراحی‌شده جهت افزایش کارنوزین عضلانی و به تعویق انداختن خستگی در تمرینات پرفشار."
      },
      {
        id: "carnitine-3000",
        image: "./creatine-orange.jpg",
        title: ["ال-کارنیتین", "۳۰۰۰"],
        subtitle: "محلول انتقال اسیدهای چرب",
        tags: ["۳۰۰۰ میلی‌گرم", "۳۲ سروینگ", "جذب سریع مایع"],
        price: "۲۷.۹۹ $",
        desc: "ال-کارنیتین مایع با قدرت بالا جهت تسهیل انتقال اسیدهای چرب به درون میتوکندری و تبدیل چربی به انرژی پاک."
      }
    ]
  },
  {
    id: "recovery",
    title: "سری آمینو و ریکاوری",
    tagline: "فراهمی زیستی فوری، مهار کاتابولیسم و سلامت مفاصل",
    items: [
      {
        id: "bcaa-8000",
        image: "./creatine-card.jpg",
        title: ["بی‌سی‌ای‌ای", "۸۰۰۰"],
        subtitle: "تخمیری فوری نسبت ۲:۱:۱",
        tags: ["۸ گرم BCAA", "۵۰ سروینگ", "الکترولیت دریایی"],
        price: "۳۶.۹۹ $",
        desc: "اسیدهای آمینه شاخه‌دار بر پایه تخمیر گیاهی تقویت‌شده با الکترولیت‌های دریایی Aquamin و عصاره آب نارگیل."
      },
      {
        id: "eaa-complete-9000",
        image: "./creatine-card.jpg",
        title: ["ماتریکس EAA", "۹۰۰۰"],
        subtitle: "طیف کامل ۹ اسید آمینه ضروری",
        tags: ["۹ آمینواسید کامل", "۴۵ سروینگ", "تخمیر وگان"],
        price: "۳۹.۹۹ $",
        desc: "طیف کامل ۹ اسید آمینه ضروری فرموله شده برای سنتز حداکثری پروتئین عضلانی و جلوگیری از تحلیل عضلات."
      },
      {
        id: "glutamine-1000",
        image: "./whey-card.jpg",
        title: ["ال-گلوتامین", "۱۰۰۰"],
        subtitle: "پپتید ریکاوری تخمیری",
        tags: ["۵ گرم در هر سرو", "۱۰۰ سروینگ", "تقویت سیستم ایمنی"],
        price: "۲۹.۹۹ $",
        desc: "ال-گلوتامین تخمیری فوق خالص حامی ترمیم دیواره روده، بازسازی گلیکوژن و سلامت سیستم دفاعی بدن."
      },
      {
        id: "hmb-1000",
        image: "./creatine-card.jpg",
        title: ["سپر HMB", "۱۰۰۰"],
        subtitle: "متابولیت مهارکننده تحلیل عضلانی",
        tags: ["۱۰۰۰ میلی‌گرم", "۱۲۰ کپسول", "حفظ عضلات خشک"],
        price: "۲۸.۹۹ $",
        desc: "کلسیم بتا-هیدروکسی بتا-متیل‌بوتیرات تایید شده بالینی جهت محافظت از عضلات در دوره‌های کات و رژیم‌های سخت."
      },
      {
        id: "electrolyte-fuel",
        image: "./creatine-orange.jpg",
        title: ["الکترولیت", "هیدرا"],
        subtitle: "هیدراتاسیون با املاح اقیانوسی",
        tags: ["۵ ماده معدنی یونی", "۶۰ سروینگ", "آبرسانی سریع"],
        price: "۲۴.۹۹ $",
        desc: "فرمول هیدراتاسیون پیشرفته با الکترولیت‌های یونی اقیانوسی جهت پیشگیری از گرفتگی عضلات، تعادل مایعات و انعطاف مفاصل."
      },
      {
        id: "ashwagandha-ksm",
        image: "./creatine-card.jpg",
        title: ["آشواگاندا", "KSM-66"],
        subtitle: "عصاره ریشه کامل ارگانیک",
        tags: ["۶۰۰ میلی‌گرم", "۶۰ کپسول", "تعادل کورتیزول و خواب"],
        price: "۲۶.۹۹ $",
        desc: "عصاره ریشه خالص آشواگاندا KSM-66 استاندارد شده بالینی برای کاهش سطح کورتیزول، استرس و بهبود ریکاوری عصبی."
      },
      {
        id: "zma-night-formula",
        image: "./creatine-orange.jpg",
        title: ["زد‌ام‌ای شبانه", "خواب عمیق"],
        subtitle: "کمپلکس آنابولیک ریکاوری",
        tags: ["روی و منیزیم", "۹۰ کپسول", "خواب عمیق REM"],
        price: "۲۴.۹۹ $",
        desc: "روی مونو متیونین، منیزیم آسپارتات و ویتامین B6 جهت ترشح طبیعی هورمون‌های ترمیمی و خواب باکیفیت شبانه."
      },
      {
        id: "multivitamin-elite",
        image: "./whey-card.jpg",
        title: ["مولتی الیت", "پرو"],
        subtitle: "پک ریزمغذی‌های ورزشکاران",
        tags: ["۳۲ ماده مغذی", "۶۰ سروینگ", "مواد معدنی کلاته"],
        price: "۳۱.۹۹ $",
        desc: "مولتی‌ویتامین پیشرفته با املاح کلاته با جذب حداکثری جهت شارژ مجدد آنزیم‌های متابولیک و ایمنی بدن."
      }
    ]
  }
];

export default function ProductsSection({
  onBackToHero,
  onOpenCart,
  cartCount = 0,
  onOpenAbout,
  onAddToCart,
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

    const handleWheel = (e) => {
      if (selectedProduct || activeCategoryModal || infoModal || isExitingRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return; // Ignore initial inertial momentum from Hero
      if (window.scrollY <= 10 && e.deltaY < -30) {
        const now = Date.now();
        if (now - lastWheelTimeRef.current < 1000) return;
        lastWheelTimeRef.current = now;
        handleExitBackToHero();
      }
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (selectedProduct || activeCategoryModal || infoModal || isExitingRef.current) return;
      if (Date.now() - mountTimeRef.current < 600) return;
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchEndY - touchStartY;
      if (window.scrollY <= 5 && diff > 50) {
        const now = Date.now();
        if (now - lastWheelTimeRef.current < 1000) return;
        lastWheelTimeRef.current = now;
        handleExitBackToHero();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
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
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#F25A2B] text-white font-bold transition-all duration-200 cursor-pointer group shadow-xs"
                title="صفحه محصولات (فعال)"
              >
                <Grid className="w-3.5 h-3.5 text-white" />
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

      {/* Footer Info */}
      <footer className="pt-6 border-t border-[#2B343D]/60 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C949C] gap-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F25A2B]" />
          <span>برای بازگشت به صفحه اصلی به بالا اسکرول کنید یا روی «صفحه اصلی» بزنید</span>
        </div>
        <div className="tracking-wide text-[10px] text-[#F6EBD3]/60">
          تغذیه ورزشی پیشرفته ASN © ۲۰۲۶ • ۵ لاین تخصصی × ۲۵ فرمولاسیون
        </div>
      </footer>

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

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200" dir="rtl">
          <div
            className="w-full max-w-lg bg-gradient-to-br from-[#1C252E] to-[#161D25] border border-[#2B343D] p-6 sm:p-8 rounded-2xl shadow-2xl text-[#F6EBD3] relative animate-in zoom-in-95 duration-200 text-right"
            style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-5 left-5 text-[#8C949C] hover:text-white transition-colors cursor-pointer"
              aria-label="بستن پنجره"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <img
                src={selectedProduct.image}
                alt=""
                className="w-20 h-20 rounded-xl object-cover bg-black/50 border border-[#2B343D]"
              />
              <div>
                <span className="text-[10px] font-bold tracking-[0.15em] text-[#F25A2B] uppercase">
                  درجه دارویی و آزمایشگاهی
                </span>
                <h3 className="text-2xl font-extrabold text-white">
                  {selectedProduct.title.join(" ")}
                </h3>
                <span className="text-lg font-bold text-[#F25A2B]">{selectedProduct.price}</span>
              </div>
            </div>

            <p className="text-xs text-[#8C949C] leading-relaxed mb-6">
              {selectedProduct.desc}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedProduct.tags.map((t) => (
                <span key={t} className="px-3 py-1 rounded-md bg-[#222A33] border border-[#2B343D] text-[11px] text-[#F6EBD3]">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-3 pt-4 border-t border-[#2B343D]">
              <button
                onClick={() => {
                  if (onAddToCart) {
                    const priceNum = parseFloat(selectedProduct.price.replace(/[^\d.]/g, "")) || 39.99;
                    onAddToCart({
                      id: selectedProduct.id,
                      title: selectedProduct.title.join(" "),
                      subtitle: selectedProduct.subtitle,
                      price: selectedProduct.price,
                      priceNum: priceNum,
                      image: selectedProduct.image,
                    });
                  }
                  setSelectedProduct(null);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F25A2B] hover:bg-[#ff6938] text-white py-3 px-6 text-xs font-bold tracking-wider rounded-xs transition-all shadow-lg shadow-[#F25A2B]/25 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>افزودن به سبد خرید — {selectedProduct.price}</span>
              </button>
              <button
                onClick={() => setSelectedProduct(null)}
                className="py-3 px-5 text-xs font-medium text-[#8C949C] hover:text-white bg-[#222A33] rounded-xs transition-colors cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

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
