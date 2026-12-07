import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  FlaskConical,
  Award,
  Users,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Building2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AboutModal({
  isOpen,
  onClose,
  initialTab = "about",
  onNavigateToProducts,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  // Lock background scroll and support Escape key while About page is open
  useEffect(() => {
    if (!isOpen) return;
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

  const tabs = [
    { id: "about", label: "درباره ASN", icon: Building2 },
    { id: "science", label: "دانش و پژوهش", icon: FlaskConical },
    { id: "quality", label: "کیفیت و اصالت", icon: Award },
    { id: "athletes", label: "ورزشکاران", icon: Users },
  ];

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

          <div className="relative z-10 min-h-screen max-w-[1200px] mx-auto px-5 sm:px-10 lg:px-14 py-5 sm:py-7 flex flex-col">
            {/* Top Navigation Bar */}
            <header className="flex items-center justify-between gap-4 pb-4 border-b border-[#2B343D]/70">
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

                <span className="h-4 w-px bg-[#2B343D]" />

                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C949C] hover:text-[#F6EBD3] transition-colors cursor-pointer group"
                >
                  <ArrowRight className="w-4 h-4 text-[#F25A2B] transition-transform group-hover:translate-x-0.5" />
                  <span>بازگشت</span>
                </button>
              </div>

              <div className="hidden md:flex items-center gap-2.5 text-xs font-bold text-[#F6EBD3]">
                <span className="h-2 w-2 rounded-full bg-[#F25A2B] shadow-[0_0_8px_#F25A2B]" />
                <span>آزمایشگاه‌های بیومولکولی ASN</span>
              </div>

              <div className="flex items-center gap-2.5">
                {onNavigateToProducts && (
                  <button
                    onClick={() => {
                      onClose();
                      onNavigateToProducts();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] text-[11px] font-bold text-white transition-all shadow-md shadow-[#F25A2B]/25 cursor-pointer"
                  >
                    <span>کاتالوگ محصولات</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="بستن صفحه درباره ما"
                  className="p-2 rounded-full bg-[#1C242D] border border-[#2B343D] text-[#8C949C] hover:text-white hover:border-[#3A4552] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Page Intro & Tabs */}
            <div className="py-7 sm:py-9 space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#F25A2B] tracking-wide mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>مرجع فرمولاسیون مکمل‌های ارگوژنیک ورزشی با درجه دارویی</span>
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    آزمایشگاه‌های بیومولکولی ASN
                  </h1>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1.5 p-1.5 bg-[#121820] rounded-2xl border border-[#2B343D]/80 overflow-x-auto">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                          isActive
                            ? "bg-[#F25A2B] text-white shadow-md shadow-[#F25A2B]/25"
                            : "text-[#8C949C] hover:text-[#F6EBD3] hover:bg-[#1A222C]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tab Content Area */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="pt-2"
                >
                  {activeTab === "about" && (
                    <div className="space-y-6">
                      <div className="p-6 sm:p-8 rounded-3xl bg-[#1A222B]/90 border border-[#2B343D] space-y-4">
                        <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                          <Building2 className="w-4 h-4" />
                          <span>داستان و ماموریت ASN</span>
                        </div>
                        <h2 className="text-xl sm:text-3xl font-black text-white">
                          تعهد ما به علم و حداکثر پتانسیل ژنتیکی ورزشکار
                        </h2>
                        <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed max-w-3xl">
                          مجموعه ASN با هدف ایجاد تحولی بنیادین در صنعت مکمل‌های ارگوژنیک پایه‌گذاری شد؛ ایجاد پیوندی ناگسستنی میان فارماکولوژی بالینی، بیوشیمی سلولی و نیازهای شدید ورزشکاران حرفه‌ای در بالاترین سطوح رقابتی جهان.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-6 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] text-center">
                          <div className="text-3xl font-black text-[#F25A2B]">۱۰۰٪</div>
                          <div className="text-sm font-bold text-white mt-2">خلوص فارماکوپه</div>
                          <p className="text-xs text-[#8C949C] mt-1">بدون پرکننده‌های ارزان قیمت</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] text-center">
                          <div className="text-3xl font-black text-[#F25A2B]">۳ لایه</div>
                          <div className="text-sm font-bold text-white mt-2">تست آزمایشگاهی مستقل</div>
                          <p className="text-xs text-[#8C949C] mt-1">مطابق الزامات سازمان وادا</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] text-center">
                          <div className="text-3xl font-black text-[#F25A2B]">۰٪</div>
                          <div className="text-sm font-bold text-white mt-2">مواد ممنوعه و ناخالصی</div>
                          <p className="text-xs text-[#8C949C] mt-1">مورد تایید Informed-Sport</p>
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl bg-[#141B22] border border-[#2B343D] space-y-2">
                        <h3 className="text-sm font-bold text-white">چشم‌انداز ما:</h3>
                        <p className="text-xs sm:text-sm text-[#8C949C] leading-relaxed">
                          ما معتقدیم هر گرم از مکملی که مصرف می‌کنید باید دقیقا همان اثربخشی فیزیولوژیک نوید داده شده را داشته باشد. شفافیت کامل در فرمولاسیون و حذف ترکیبات مخفی، سنگ بنای اعتماد قهرمانان به ASN است.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === "science" && (
                    <div className="space-y-6">
                      <div className="p-6 sm:p-8 rounded-3xl bg-[#1A222B]/90 border border-[#2B343D] space-y-3">
                        <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                          <FlaskConical className="w-4 h-4" />
                          <span>ماتریکس بیومولکولی ASN</span>
                        </div>
                        <h2 className="text-xl sm:text-3xl font-black text-white">
                          دانش، فناوری و پژوهش‌های فرمولاسیون
                        </h2>
                        <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed max-w-3xl">
                          مهندسی‌شده بر پایه فیزیولوژی سلولی. ما از فیلتراسیون جریان متقاطع سرد و استخراج آنزیمی پپتیدها برای دستیابی به بیشترین فراهمی زیستی بهره می‌بریم.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-2">
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#F25A2B] shrink-0" />
                            <span>میکروفیلتراسیون سرد زیر صفر درجه</span>
                          </h3>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            فرآوری شده در دمای زیر ۴ درجه سانتی‌گراد جهت حفظ کامل پیوندهای پپتیدی، ایمونوگلوبولین‌ها و بتا-لاکتوگلوبولین‌ها بدون هرگونه تخریب ساختار پروتئین در اثر حرارت.
                          </p>
                        </div>

                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-2">
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#F25A2B] shrink-0" />
                            <span>پخش‌پذیری با مش ۲۰۰ میکرونیزه</span>
                          </h3>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            کاهش ابعاد ذرات به مقیاس میکرونی جهت حلالیت برق‌آسا در مایعات خنک بدون ایجاد توده، چسبندگی یا ایجاد نفخ گوارشی.
                          </p>
                        </div>

                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-2">
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#F25A2B] shrink-0" />
                            <span>احتباس آنزیمی نیتروژن عضلانی</span>
                          </h3>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            پپتیدهای زنجیره‌کوتاه هیدرولیز شده که فرآیند هضم طولانی را میانبر زده و مستقیماً جذب بافت‌های عضلانی تخلیه شده می‌شوند.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "quality" && (
                    <div className="space-y-6">
                      <div className="p-6 sm:p-8 rounded-3xl bg-[#1A222B]/90 border border-[#2B343D] space-y-3">
                        <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                          <Award className="w-4 h-4" />
                          <span>استاندارد طلایی تایید اصالت</span>
                        </div>
                        <h2 className="text-xl sm:text-3xl font-black text-white">
                          تضمین کیفیت و خلوص آزمایشگاهی
                        </h2>
                        <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed max-w-3xl">
                          تمامی محموله‌ها تحت ۳ لایه آزمایش خلوص‌سنجی کروماتوگرافی مایع با کارایی بالا (HPLC) و استانداردهای ضددوپینگ بین‌المللی قرار می‌گیرند.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-2">
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>منطبق بر مقررات وادا (WADA) و Informed-Sport</span>
                          </h3>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            غربالگری دقیق بیش از ۲۸۰ ماده ممنوعه و محرک توسط آزمایشگاه‌های مستقل LGC انگلستان، مورد تایید ورزشکاران بازی‌های المپیک.
                          </p>
                        </div>

                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-2">
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>سنجش دوز با دقت ۹۹.۹٪ با کروماتوگرافی HPLC</span>
                          </h3>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            تضمین انطباق کامل گرم‌به‌گرم مواد موثره درج‌شده بر روی بسته‌بندی با پودر یا کپسول داخل محصول بدون هیچ انحراف میلی‌گرمی.
                          </p>
                        </div>

                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-2">
                          <h3 className="text-sm font-bold text-white flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>اتاق‌های تمیز با گواهینامه‌های cGMP و NSF</span>
                          </h3>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            تولید انحصاری در کلین‌روم‌های تحت کنترل دمایی و رطوبتی با فیلتراسیون هوای HEPA و نظارت دقیق میکروبیولوژیک دوره‌ای.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "athletes" && (
                    <div className="space-y-6">
                      <div className="p-6 sm:p-8 rounded-3xl bg-[#1A222B]/90 border border-[#2B343D] space-y-3">
                        <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                          <Users className="w-4 h-4" />
                          <span>فهرست ورزشکاران نخبه و قهرمانان</span>
                        </div>
                        <h2 className="text-xl sm:text-3xl font-black text-white">
                          ورزشکاران و سفیران ASN
                        </h2>
                        <p className="text-xs sm:text-sm text-[#A8B2BC] leading-relaxed max-w-3xl">
                          از سکوهای جهانی تا میدان‌های سنگین رقابت، ASN سوخت‌رسان رکوردداران جهان، نیروهای تاکتیکال و قهرمانان فیزیک است.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-1.5">
                          <div className="text-[11px] text-[#F25A2B] font-bold">دو و میدانی المپیک</div>
                          <div className="text-base font-bold text-white">تیم‌های سرعت و پرش</div>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            تولید توان انفجاری با کراتین ۵۰۰۰ و بتا-آلانین خالص.
                          </p>
                        </div>
                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-1.5">
                          <div className="text-[11px] text-[#F25A2B] font-bold">لیگ حرفه‌ای IFBB Pro</div>
                          <div className="text-base font-bold text-white">قهرمانان فیزیک و بدنسازی</div>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            حفظ عضلات خشک با ۱۰۰٪ پروتئین وی ایزوله فیلتر سرد.
                          </p>
                        </div>
                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-1.5">
                          <div className="text-[11px] text-[#F25A2B] font-bold">تمرینات تاکتیکال و استقامتی</div>
                          <div className="text-base font-bold text-white">عملیات ویژه و رویدادهای Hyrox</div>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            استقامت تنفسی و عضلانی بالا با پمپ قبل تمرین و الکترولیت‌ها.
                          </p>
                        </div>
                        <div className="p-5 rounded-2xl bg-[#1A222B]/90 border border-[#2B343D] space-y-1.5">
                          <div className="text-[11px] text-[#F25A2B] font-bold">ورزش‌های رزمی و مبارزه‌ای</div>
                          <div className="text-base font-bold text-white">MMA و گرپلینگ</div>
                          <p className="text-xs text-[#8C949C] leading-relaxed">
                            ریکاوری فوری درون‌تمرینی با ماتریکس BCAA نسبت ۲:۱:۱.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
