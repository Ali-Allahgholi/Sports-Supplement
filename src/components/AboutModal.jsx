import React, { useState, useEffect } from "react";
import { X, FlaskConical, Award, Users, CheckCircle2, ShieldCheck, Sparkles, Building2 } from "lucide-react";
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

  const tabs = [
    { id: "about", label: "درباره ASN", icon: Building2 },
    { id: "science", label: "دانش و پژوهش", icon: FlaskConical },
    { id: "quality", label: "کیفیت و اصالت", icon: Award },
    { id: "athletes", label: "ورزشکاران", icon: Users },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 select-none"
          dir="rtl"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] bg-gradient-to-br from-[#1A222B] to-[#141B22] border border-[#2B343D] rounded-2xl shadow-2xl text-[#F6EBD3] flex flex-col overflow-hidden text-right"
            style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          >
            {/* Header with Title, Tabs and Close */}
            <div className="p-5 sm:p-6 border-b border-[#2B343D] bg-[#161D25]/70">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="relative inline-block h-[22px] w-[22px] rounded-full border-[1.5px] border-[#F25A2B]">
                    <i className="absolute left-[4px] top-[7px] h-[3px] w-[3px] rounded-full bg-[#F25A2B]" />
                    <i className="absolute right-[4px] top-[7px] h-[3px] w-[3px] rounded-full bg-[#F25A2B]" />
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-white">
                      آزمایشگاه‌های بیومولکولی ASN
                    </h2>
                    <p className="text-[11px] text-[#8C949C]">
                      مرجع فرمولاسیون مکمل‌های ارگوژنیک ورزشی با درجه دارویی
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-[#222A33] hover:bg-[#2B343D] flex items-center justify-center text-[#8C949C] hover:text-white transition-colors cursor-pointer"
                  aria-label="بستن پنجره"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-[#121820] rounded-xl border border-[#2B343D]/80 overflow-x-auto no-scrollbar">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "bg-[#F25A2B] text-white shadow-sm"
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

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {activeTab === "about" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>داستان و ماموریت ASN</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    تعهد ما به علم و حداکثر پتانسیل ژنتیکی ورزشکار
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8C949C] leading-relaxed">
                    مجموعه ASN با هدف ایجاد تحولی بنیادین در صنعت مکمل‌های ارگوژنیک پایه‌گذاری شد؛ ایجاد پیوندی ناگسستنی میان فارماکولوژی بالینی، بیوشیمی سلولی و نیازهای شدید ورزشکاران حرفه‌ای در بالاترین سطوح رقابتی جهان.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                    <div className="p-3.5 rounded-xl bg-[#222A33] border border-[#2B343D] text-center">
                      <div className="text-xl font-black text-[#F25A2B]">۱۰۰٪</div>
                      <div className="text-xs font-bold text-white mt-1">خلوص فارماکوپه</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">بدون پرکننده‌های ارزان قیمت</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#222A33] border border-[#2B343D] text-center">
                      <div className="text-xl font-black text-[#F25A2B]">۳ لایه</div>
                      <div className="text-xs font-bold text-white mt-1">تست آزمایشگاهی مستقل</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">مطابق الزامات سازمان وادا</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#222A33] border border-[#2B343D] text-center">
                      <div className="text-xl font-black text-[#F25A2B]">۰٪</div>
                      <div className="text-xs font-bold text-white mt-1">مواد ممنوعه و ناخالصی</div>
                      <p className="text-[10px] text-[#8C949C] mt-1">مورد تایید Informed-Sport</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#141B22] border border-[#2B343D] space-y-2">
                    <h4 className="text-xs font-bold text-white">چشم‌انداز ما:</h4>
                    <p className="text-xs text-[#8C949C] leading-relaxed">
                      ما معتقدیم هر گرم از مکملی که مصرف می‌کنید باید دقیقا همان اثربخشی فیزیولوژیک نوید داده شده را داشته باشد. شفافیت کامل در فرمولاسیون و حذف ترکیبات مخفی، سنگ بنای اعتماد قهرمانان به ASN است.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "science" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                    <FlaskConical className="w-4 h-4" />
                    <span>ماتریکس بیومولکولی ASN</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    دانش، فناوری و پژوهش‌های فرمولاسیون
                  </h3>
                  <p className="text-xs text-[#8C949C] leading-relaxed">
                    مهندسی‌شده بر پایه فیزیولوژی سلولی. ما از فیلتراسیون جریان متقاطع سرد و استخراج آنزیمی پپتیدها برای دستیابی به بیشترین فراهمی زیستی بهره می‌بریم.
                  </p>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F25A2B]" />
                        میکروفیلتراسیون سرد زیر صفر درجه
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        فرآوری شده در دمای زیر ۴ درجه سانتی‌گراد جهت حفظ کامل پیوندهای پپتیدی، ایمونوگلوبولین‌ها و بتا-لاکتوگلوبولین‌ها بدون هرگونه تخریب ساختار پروتئین در اثر حرارت.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F25A2B]" />
                        پخش‌پذیری با مش ۲۰۰ میکرونیزه
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        کاهش ابعاد ذرات به مقیاس میکرونی جهت حلالیت برق‌آسا در مایعات خنک بدون ایجاد توده، چسبندگی یا ایجاد نفخ گوارشی.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F25A2B]" />
                        احتباس آنزیمی نیتروژن عضلانی
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        پپتیدهای زنجیره‌کوتاه هیدرولیز شده که فرآیند هضم طولانی را میانبر زده و مستقیماً جذب بافت‌های عضلانی تخلیه شده می‌شوند.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "quality" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                    <Award className="w-4 h-4" />
                    <span>استاندارد طلایی تایید اصالت</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    تضمین کیفیت و خلوص آزمایشگاهی
                  </h3>
                  <p className="text-xs text-[#8C949C] leading-relaxed">
                    تمامی محموله‌ها تحت ۳ لایه آزمایش خلوص‌سنجی کروماتوگرافی مایع با کارایی بالا (HPLC) و استانداردهای ضددوپینگ بین‌المللی قرار می‌گیرند.
                  </p>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        منطبق بر مقررات وادا (WADA) و Informed-Sport
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        غربالگری دقیق بیش از ۲۸۰ ماده ممنوعه و محرک توسط آزمایشگاه‌های مستقل LGC انگلستان، مورد تایید ورزشکاران بازی‌های المپیک.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        سنجش دوز با دقت ۹۹.۹٪ با کروماتوگرافی HPLC
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        تضمین انطباق کامل گرم‌به‌گرم مواد موثره درج‌شده بر روی بسته‌بندی با پودر یا کپسول داخل محصول بدون هیچ انحراف میلی‌گرمی.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#222A33] border border-[#2B343D]">
                      <h4 className="text-xs font-bold text-white tracking-wide mb-1 flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        اتاق‌های تمیز با گواهینامه‌های cGMP و NSF بین‌المللی
                      </h4>
                      <p className="text-[11px] text-[#8C949C] leading-relaxed">
                        تولید انحصاری در کلین‌روم‌های تحت کنترل دمایی و رطوبتی با فیلتراسیون هوای HEPA و نظارت دقیق میکروبیولوژیک دوره‌ای.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "athletes" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs tracking-wider text-[#F25A2B] font-bold">
                    <Users className="w-4 h-4" />
                    <span>فهرست ورزشکاران نخبه و قهرمانان</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    ورزشکاران و سفیران ASN
                  </h3>
                  <p className="text-xs text-[#8C949C] leading-relaxed">
                    از سکوهای جهانی تا میدان‌های سنگین رقابت، ASN سوخت‌رسان رکوردداران جهان، نیروهای تاکتیکال و قهرمانان فیزیک است.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
            </div>

            {/* Footer Buttons */}
            <div className="p-4 sm:p-5 border-t border-[#2B343D] bg-[#161D25] flex flex-col sm:flex-row gap-2.5">
              {onNavigateToProducts && (
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToProducts();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#F25A2B] hover:bg-[#ff6938] text-white py-2.5 px-5 text-xs font-bold tracking-wider rounded-lg transition-all shadow-md shadow-[#F25A2B]/20 cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  <span>مشاهده کاتالوگ محصولات</span>
                </button>
              )}
              <button
                onClick={onClose}
                className="py-2.5 px-5 text-xs font-semibold text-[#8C949C] hover:text-white bg-[#222A33] hover:bg-[#2B343D] rounded-lg transition-colors cursor-pointer"
              >
                بستن
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
