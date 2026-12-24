import React from "react";
import { NavLink, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  FolderTree,
  ShoppingCart,
  Users,
  Settings,
  LogOut,
  ExternalLink,
  X,
  Dumbbell,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/admin", label: "داشبورد", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "محصولات", icon: Package },
  { to: "/admin/categories", label: "دسته‌بندی‌ها", icon: FolderTree },
  { to: "/admin/orders", label: "سفارش‌ها", icon: ShoppingCart },
  { to: "/admin/users", label: "کاربران", icon: Users },
  { to: "/admin/settings", label: "تنظیمات", icon: Settings },
];

function SidebarContent({ onClose, onLogout }) {
  return (
    <div className="flex h-full flex-col bg-[#141B22] border-l border-[#2B343D]">
      {/* Brand header */}
      <div className="flex h-16 items-center justify-between border-b border-[#2B343D] px-5">
        <Link
          to="/admin"
          onClick={onClose}
          className="flex items-center gap-3 group"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F25A2B]/15 border border-[#F25A2B]/40 text-[#F25A2B] transition group-hover:bg-[#F25A2B] group-hover:text-white">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-wide text-[#F6EBD3]">
              ASN <span className="text-[#F25A2B]">Mokamel</span>
            </p>
            <p className="text-[10px] font-medium text-[#8C949C]">
              پنل مدیریت فروشگاه
            </p>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#8C949C] hover:bg-[#2B343D] hover:text-[#F6EBD3] lg:hidden"
            aria-label="بستن منو"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-2 text-[10px] font-bold tracking-wider text-[#8C949C]/80">
          مدیریت فروشگاه
        </p>
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-[#F25A2B]/15 text-[#F6EBD3] border border-[#F25A2B]/35 shadow-sm"
                  : "text-[#8C949C] border border-transparent hover:bg-[#1C252E] hover:text-[#F6EBD3]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute right-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-l-full bg-[#F25A2B]" />
                )}
                <Icon
                  className={`h-4 w-4 transition-colors ${
                    isActive
                      ? "text-[#F25A2B]"
                      : "text-[#8C949C] group-hover:text-[#F6EBD3]"
                  }`}
                />
                <span>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom actions */}
      <div className="space-y-1.5 border-t border-[#2B343D] p-3">
        <Link
          to="/"
          className="flex items-center justify-between rounded-xl border border-[#2B343D] bg-[#1C252E]/60 px-3.5 py-2.5 text-xs font-semibold text-[#F6EBD3] transition hover:border-[#F25A2B]/40 hover:bg-[#1C252E]"
        >
          <span>مشاهده فروشگاه</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#8C949C]" />
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/10"
        >
          <LogOut className="h-4 w-4" />
          <span>خروج از پنل</span>
        </button>
      </div>
    </div>
  );
}

export default function AdminSidebar({ mobileOpen, onCloseMobile, onLogout }) {
  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:right-0 lg:z-30 lg:block lg:w-64">
        <SidebarContent onLogout={onLogout} />
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" dir="rtl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.22 }}
              className="fixed inset-y-0 right-0 z-10 w-64 shadow-2xl"
            >
              <SidebarContent onClose={onCloseMobile} onLogout={onLogout} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
