import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="store-footer"
      className="mt-8 pt-8 pb-6 border-t border-[#2B343D]/70 text-[#F6EBD3]"
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      <div className="max-w-[1020px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Store Name & Short Description */}
        <div className="space-y-2 max-w-lg">
          <div className="flex items-center gap-2.5">
            <span className="relative inline-block h-[18px] w-[18px] rounded-full border-[1.5px] border-[#F25A2B]">
              <i className="absolute left-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
              <i className="absolute right-[3.5px] top-[6px] h-[2px] w-[2px] rounded-full bg-[#F25A2B]" />
            </span>
            <h3 className="text-sm sm:text-base font-black text-white">
              فروشگاه تخصصی مکمل‌های ورزشی ASN
            </h3>
          </div>
          <p className="text-xs text-[#8C949C] leading-relaxed">
            ارائه‌دهنده مکمل‌های ورزشی اورجینال با گرید دارویی و تاییدیه‌های
            آزمایشگاهی معتبر، ویژه ورزشکاران حرفه‌ای و بدنسازان.
          </p>
        </div>

        {/* Store Contact Info (Address, Phone, Hours) & Socials */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 text-xs text-[#A8B2BC]">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#F25A2B] shrink-0" />
              <span>
                آدرس: تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۲۴۸
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#F25A2B] shrink-0" />
              <span>تلفن تماس: ۸۸۹۴۲۳۱۰-۰۲۱</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#F25A2B] shrink-0" />
              <span>ساعت پاسخگویی: روزانه، ۹ صبح تا ۲۱</span>
            </div>
          </div>

          {/* Social Links: Instagram, Telegram, Facebook */}
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام ASN"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C242D] border border-[#2B343D] hover:border-[#F25A2B] text-[11px] font-medium text-[#A8B2BC] hover:text-[#F25A2B] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              <span>اینستاگرام</span>
            </a>

            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              aria-label="تلگرام ASN"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C242D] border border-[#2B343D] hover:border-[#F25A2B] text-[11px] font-medium text-[#A8B2BC] hover:text-[#F25A2B] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <path d="M22 2 11 13" />
                <path d="M22 2 15 22 11 13 2 9 22 2z" />
              </svg>
              <span>تلگرام</span>
            </a>

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="فیسبوک ASN"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C242D] border border-[#2B343D] hover:border-[#F25A2B] text-[11px] font-medium text-[#A8B2BC] hover:text-[#F25A2B] transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-3.5 h-3.5"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
              <span>فیسبوک</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-[1020px] mx-auto mt-6 pt-4 border-t border-[#2B343D]/40 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#8C949C]/80">
        <span>تمامی حقوق برای فروشگاه ASN محفوظ است © ۲۰۲۶</span>
      </div>
    </footer>
  );
}
