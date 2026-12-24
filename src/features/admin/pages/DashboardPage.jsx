import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Wallet,
  ShoppingCart,
  Package,
  Users,
  AlertTriangle,
  ArrowLeft,
  Plus,
} from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { getProducts, getCategories } from "../../../api/products.api";
import { getOrders } from "../../../api/orders.api";
import { getUsers } from "../../../api/users.api";
import { formatToman } from "../../../data/products";

export default function DashboardPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([getProducts(), getCategories(), getOrders(), getUsers()]).then(
      ([p, c, o, u]) => {
        if (!active) return;
        setProducts(p);
        setCategories(c);
        setOrders(o);
        setUsers(u);
        setLoading(false);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== "cancelled");
    const revenue = validOrders.reduce((sum, o) => sum + (o.totalNum || 0), 0);
    const pendingOrders = orders.filter((o) => o.status === "pending").length;
    const outOfStock = products.filter((p) => (p.stock ?? 0) <= 0).length;
    const lowStock = products.filter(
      (p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= 6
    );
    return { revenue, pendingOrders, outOfStock, lowStock };
  }, [orders, products]);

  const categoryDistribution = useMemo(() => {
    const total = Math.max(1, products.length);
    return categories.map((cat) => {
      const count = products.filter((p) => p.categoryId === cat.id).length;
      return {
        ...cat,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  }, [categories, products]);

  const recentOrders = orders.slice(0, 5);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-32 animate-pulse rounded-2xl border border-[#2B343D] bg-[#1C252E]/60"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-2xl border border-[#2B343D] bg-[#1C252E]/60" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quick banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#2B343D] bg-gradient-to-l from-[#1C252E] via-[#1C252E] to-[#F25A2B]/10 p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-extrabold text-[#F6EBD3]">
            خلاصه وضعیت فروشگاه امروز
          </h2>
          <p className="mt-1 text-xs text-[#8C949C]">
            {stats.pendingOrders > 0
              ? `${stats.pendingOrders.toLocaleString("fa-IR")} سفارش در انتظار بررسی و ${stats.outOfStock.toLocaleString("fa-IR")} محصول ناموجود دارید.`
              : "همه سفارش‌ها بررسی شده‌اند و وضعیت فروشگاه عادی است."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F25A2B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e04d20]"
          >
            <Plus className="h-4 w-4" />
            <span>افزودن محصول</span>
          </Link>
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2B343D] bg-[#141B22] px-4 py-2.5 text-xs font-semibold text-[#F6EBD3] transition hover:border-[#F25A2B]/40"
          >
            <span>مدیریت سفارش‌ها</span>
          </Link>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="فروش کل (سفارش‌های معتبر)"
          value={formatToman(stats.revenue)}
          trend="+۱۸٪"
          trendUp
          subtitle="نسبت به ماه گذشته"
          icon={Wallet}
          accent="orange"
        />
        <StatCard
          title="کل سفارش‌ها"
          value={`${orders.length.toLocaleString("fa-IR")} سفارش`}
          trend={`${stats.pendingOrders.toLocaleString("fa-IR")} در انتظار`}
          trendUp={stats.pendingOrders === 0}
          subtitle="نیاز به پیگیری"
          icon={ShoppingCart}
          accent="sky"
        />
        <StatCard
          title="تعداد محصولات"
          value={`${products.length.toLocaleString("fa-IR")} کالا`}
          subtitle={`${stats.outOfStock.toLocaleString("fa-IR")} ناموجود`}
          icon={Package}
          accent="amber"
        />
        <StatCard
          title="کاربران ثبت‌نام‌شده"
          value={`${users.length.toLocaleString("fa-IR")} نفر`}
          trend="+۱۲٪"
          trendUp
          subtitle={`${users.filter((u) => u.role === "admin").length.toLocaleString("fa-IR")} مدیر فعال`}
          icon={Users}
          accent="emerald"
        />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent orders */}
        <div className="xl:col-span-2 rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#2B343D] px-5 py-4">
            <h3 className="text-sm font-bold text-[#F6EBD3]">آخرین سفارش‌ها</h3>
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#F25A2B] hover:underline"
            >
              <span>مشاهده همه</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-right text-xs">
              <thead>
                <tr className="border-b border-[#2B343D] bg-[#161D25]/60 text-[#8C949C]">
                  <th className="px-5 py-3 font-semibold">کد سفارش</th>
                  <th className="px-5 py-3 font-semibold">مشتری</th>
                  <th className="px-5 py-3 font-semibold">تاریخ</th>
                  <th className="px-5 py-3 font-semibold">مبلغ کل</th>
                  <th className="px-5 py-3 font-semibold">وضعیت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2B343D]/60">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-[#2B343D]/25"
                  >
                    <td className="px-5 py-3.5 font-mono text-[11px] font-bold text-[#F6EBD3]">
                      {order.id}
                    </td>
                    <td className="px-5 py-3.5 text-[#F6EBD3]">
                      {order.customerName}
                    </td>
                    <td className="px-5 py-3.5 text-[#8C949C]">{order.date}</td>
                    <td className="px-5 py-3.5 font-semibold text-[#F6EBD3]">
                      {formatToman(order.totalNum)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right column: Category distribution + Low stock */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-5">
            <h3 className="text-sm font-bold text-[#F6EBD3]">
              توزیع محصولات در دسته‌ها
            </h3>
            <div className="mt-4 space-y-4">
              {categoryDistribution.map((cat) => (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#F6EBD3]">
                      {cat.title}
                    </span>
                    <span className="text-[#8C949C]">
                      {cat.count.toLocaleString("fa-IR")} محصول (
                      {cat.percent.toLocaleString("fa-IR")}٪)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[#161D25]">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-[#F25A2B] to-[#ff8457]"
                      style={{ width: `${cat.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#F6EBD3]">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <span>هشدار موجودی</span>
              </h3>
              <Link
                to="/admin/products"
                className="text-[11px] font-semibold text-[#F25A2B] hover:underline"
              >
                مدیریت
              </Link>
            </div>
            <div className="mt-4 space-y-2.5">
              {[...products]
                .filter((p) => (p.stock ?? 0) <= 6)
                .slice(0, 4)
                .map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#2B343D]/80 bg-[#141B22] px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#F6EBD3]">
                        {Array.isArray(p.title) ? p.title.join(" ") : p.title}
                      </p>
                      <p className="text-[10px] text-[#8C949C]">
                        {p.categoryTitle}
                      </p>
                    </div>
                    <StatusBadge
                      status={p.stock <= 0 ? "out_of_stock" : "low_stock"}
                      label={
                        p.stock <= 0
                          ? "ناموجود"
                          : `${p.stock.toLocaleString("fa-IR")} عدد`
                      }
                    />
                  </div>
                ))}
              {stats.outOfStock === 0 && stats.lowStock.length === 0 && (
                <p className="text-xs text-[#8C949C]">
                  موجودی تمام محصولات در وضعیت مطلوب است.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
