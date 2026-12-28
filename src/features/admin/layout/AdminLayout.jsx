import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import { useAuth } from "../../../context/AuthContext";

const PAGE_META = [
  {
    path: "/admin",
    exact: true,
    title: "داشبورد مدیریت",
    subtitle: "نمای کلی فروش، سفارش‌ها و وضعیت موجودی فروشگاه",
  },
  {
    path: "/admin/products",
    title: "مدیریت محصولات",
    subtitle: "افزودن، ویرایش قیمت، موجودی، سایز و جدول ارزش غذایی",
  },
  {
    path: "/admin/categories",
    title: "مدیریت دسته‌بندی‌ها",
    subtitle: "سازماندهی سری‌های مکمل و ترتیب نمایش در فروشگاه",
  },
  {
    path: "/admin/orders",
    title: "مدیریت سفارش‌ها",
    subtitle: "بررسی جزئیات سفارش مشتریان و به‌روزرسانی وضعیت ارسال",
  },
  {
    path: "/admin/users",
    title: "مدیریت کاربران",
    subtitle: "مشاهده لیست مشتریان، نقش‌ها و وضعیت حساب کاربری",
  },
  {
    path: "/admin/settings",
    title: "تنظیمات فروشگاه",
    subtitle: "اطلاعات تماس، هزینه ارسال و پیکربندی عمومی",
  },
];

export default function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const meta =
    PAGE_META.find((m) =>
      m.exact
        ? location.pathname === m.path
        : location.pathname.startsWith(m.path)
    ) || PAGE_META[0];

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div
      className="min-h-screen bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] text-[#F6EBD3]"
      dir="rtl"
    >
      {/* Subtle front-end ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(242,90,43,0.06),transparent_50%)]"
      />

      <AdminSidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onLogout={handleLogout}
      />

      <div className="relative z-10 flex min-h-screen flex-col lg:pr-64">
        <AdminTopbar
          title={meta.title}
          subtitle={meta.subtitle}
          user={user}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 pt-20 sm:p-6 sm:pt-[88px] lg:p-8 lg:pt-24">
          <div className="mx-auto w-full max-w-[1320px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
