import React from "react";
import { Menu, Search, ShieldCheck, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminTopbar({
  title,
  subtitle,
  user,
  onOpenMobileMenu,
}) {
  return (
    <header className="fixed top-0 left-0 right-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#2B343D] bg-[#161D25]/92 px-4 backdrop-blur-md sm:px-6 lg:right-64 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2B343D] bg-[#1C252E] text-[#F6EBD3] transition hover:border-[#F25A2B]/50 lg:hidden"
          aria-label="باز کردن منو"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-sm font-extrabold text-[#F6EBD3] sm:text-base">
            {title}
          </h1>
          {subtitle && (
            <p className="hidden truncate text-[11px] text-[#8C949C] sm:block">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Quick hint search link */}
        <Link
          to="/admin/products"
          className="hidden md:inline-flex items-center gap-2 rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2 text-[11px] text-[#8C949C] transition hover:border-[#F25A2B]/40 hover:text-[#F6EBD3]"
        >
          <Search className="h-3.5 w-3.5" />
          <span>جستجوی سریع محصولات...</span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B343D] bg-[#1C252E] px-3 py-2 text-[11px] font-semibold text-[#F6EBD3] transition hover:border-[#F25A2B]/40 sm:hidden"
          title="مشاهده فروشگاه"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        {/* Admin profile pill */}
        <div className="flex items-center gap-2.5 rounded-xl border border-[#2B343D] bg-[#1C252E]/80 py-1.5 pl-3 pr-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F25A2B]/20 text-[#F25A2B]">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="hidden leading-tight sm:block">
            <p className="text-xs font-bold text-[#F6EBD3]">
              {user?.name || "مدیر سیستم"}
            </p>
            <p className="text-[10px] text-[#8C949C]">
              {user?.title || "ادمین"}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
