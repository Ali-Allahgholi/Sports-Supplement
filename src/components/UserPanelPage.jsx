import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowRight,
  User,
  Phone,
  Mail,
  MapPin,
  LogOut,
  ShoppingBag,
  Package,
  Check,
  ShieldCheck,
  Save,
} from "lucide-react";
import { formatToman } from "../data/products";

const toPersianDigits = (num) => {
  const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(num).replace(/\d/g, (d) => persian[Number(d)]);
};

export default function UserPanelPage({
  isOpen,
  onClose,
  user,
  onUpdateUser,
  onLogout,
  orders = [],
  cartCount = 0,
  onOpenCart,
}) {
  const [activeTab, setActiveTab] = useState("profile"); // 'profile' | 'orders'
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [email, setEmail] = useState(user?.email || "");
  const [address, setAddress] = useState(user?.address || "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setEmail(user.email || "");
      setAddress(user.address || "");
    }
  }, [user, isOpen]);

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

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({
        ...user,
        name: name.trim() || user?.name,
        phone: phone.trim() || user?.phone,
        email: email.trim() || user?.email,
        address: address.trim(),
      });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  if (!user) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] text-[#F6EBD3]"
          style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
          dir="rtl"
        >
          {/* Ambient background */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_25%_35%,rgba(242,90,43,0.08),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#222A33]/35 to-transparent [clip-path:polygon(5%_0,38%_0,68%_100%,35%_100%)]"
          />

          <div className="relative z-10 min-h-screen max-w-[1200px] mx-auto px-5 sm:px-10 lg:px-14 py-5 sm:py-7 flex flex-col">
            {/* Header */}
            <header className="flex items-center justify-between gap-4 pb-4 border-b border-[#2B343D]/70">
              <div className="flex items-center gap-4 sm:gap-6">
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#F6EBD3] hover:text-white cursor-pointer group transition-colors"
                >
                  <span className="relative inline-block h-[20px] w-[20px] rounded-full border-[1.5px] border-[#F25A2B]">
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
                  <span>بازگشت به فروشگاه</span>
                </button>
              </div>

              <div className="hidden md:flex items-center gap-2.5 text-xs font-bold text-[#F6EBD3]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                <span>پنل کاربری و مدیریت حساب</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => {
                    onClose();
                    if (onOpenCart) onOpenCart();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F6EBD3]/30 hover:border-[#F25A2B] text-[11px] font-bold text-[#F6EBD3] transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#F25A2B]" />
                  <span>سبد خرید</span>
                  {cartCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#F25A2B] text-white leading-none">
                      {toPersianDigits(cartCount)}
                    </span>
                  )}
                </button>
                <button
                  onClick={onClose}
                  aria-label="بستن پنل کاربری"
                  className="p-2 rounded-full bg-[#1C242D] border border-[#2B343D] text-[#8C949C] hover:text-white hover:border-[#3A4552] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Dashboard Grid */}
            <div className="flex-1 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sidebar Card */}
              <aside className="lg:col-span-4 space-y-4">
                <div className="p-6 rounded-3xl bg-gradient-to-b from-[#1C252E] to-[#141B22] border border-[#2B343D] shadow-2xl space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#F25A2B]/15 border border-[#F25A2B]/40 flex items-center justify-center text-[#F25A2B]">
                      <User className="w-7 h-7" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-base sm:text-lg font-black text-white truncate">
                        {user.name || "کاربر ASN"}
                      </h2>
                      <p className="text-xs text-[#8C949C] truncate">{user.phone}</p>
                      <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-bold text-emerald-400">
                        <ShieldCheck className="w-3 h-3" />
                        عضو تاییدشده ASN
                      </span>
                    </div>
                  </div>

                  {/* Navigation Tabs */}
                  <div className="space-y-1.5 pt-2 border-t border-[#2B343D]">
                    <button
                      onClick={() => setActiveTab("profile")}
                      className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "profile"
                          ? "bg-[#F25A2B] text-white shadow-md shadow-[#F25A2B]/25"
                          : "text-[#A8B2BC] hover:bg-[#222A33] hover:text-white"
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span>اطلاعات حساب کاربری</span>
                    </button>

                    <button
                      onClick={() => setActiveTab("orders")}
                      className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "orders"
                          ? "bg-[#F25A2B] text-white shadow-md shadow-[#F25A2B]/25"
                          : "text-[#A8B2BC] hover:bg-[#222A33] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Package className="w-4 h-4" />
                        <span>سفارش‌های من</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-black/25 text-[10px]">
                        {toPersianDigits(orders.length)}
                      </span>
                    </button>
                  </div>

                  {/* Logout Button */}
                  <div className="pt-3 border-t border-[#2B343D]">
                    <button
                      onClick={() => {
                        onLogout();
                        onClose();
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#131920] border border-[#2B343D] hover:border-red-500/40 text-xs font-bold text-[#8C949C] hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>خروج از حساب کاربری</span>
                    </button>
                  </div>
                </div>
              </aside>

              {/* Main Content Area */}
              <div className="lg:col-span-8">
                {activeTab === "profile" ? (
                  <form
                    onSubmit={handleSaveProfile}
                    className="p-6 sm:p-8 rounded-3xl bg-[#1A222B]/90 border border-[#2B343D] shadow-2xl space-y-6"
                  >
                    <div>
                      <h1 className="text-xl sm:text-2xl font-black text-white">
                        مشخصات حساب کاربری
                      </h1>
                      <p className="text-xs text-[#8C949C] mt-1">
                        اطلاعات خود را برای ارسال سریع‌تر سفارش‌ها به‌روز نگه دارید.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-[#A8B2BC]">
                          نام و نام خانوادگی
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#8C949C] absolute right-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#121820] border border-[#2B343D] focus:border-[#F25A2B] focus:outline-none text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-[#A8B2BC]">
                          شماره موبایل
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-[#8C949C] absolute right-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#121820] border border-[#2B343D] focus:border-[#F25A2B] focus:outline-none text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#A8B2BC]">
                          ایمیل
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#8C949C] absolute right-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#121820] border border-[#2B343D] focus:border-[#F25A2B] focus:outline-none text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="block text-[11px] font-bold text-[#A8B2BC]">
                          آدرس ارسال سفارش
                        </label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-[#8C949C] absolute right-3.5 top-3.5" />
                          <textarea
                            rows={2}
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="آدرس دقیق جهت ارسال مکمل‌ها..."
                            className="w-full pr-10 pl-3.5 py-2.5 rounded-xl bg-[#121820] border border-[#2B343D] focus:border-[#F25A2B] focus:outline-none text-xs text-white resize-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-end">
                      <button
                        type="submit"
                        className={`inline-flex items-center gap-2 px-7 py-2.5 rounded-full text-xs font-black text-white transition-all cursor-pointer ${
                          saved
                            ? "bg-emerald-600 shadow-lg shadow-emerald-600/30"
                            : "bg-gradient-to-l from-[#F25A2B] to-[#E54B1A] hover:from-[#FF6A39] hover:to-[#F25A2B] shadow-lg shadow-[#F25A2B]/30"
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>تغییرات ذخیره شد</span>
                          </>
                        ) : (
                          <>
                            <Save className="w-4 h-4" />
                            <span>ذخیره اطلاعات</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-6 sm:p-8 rounded-3xl bg-[#1A222B]/90 border border-[#2B343D] shadow-2xl space-y-5">
                    <div>
                      <h1 className="text-xl sm:text-2xl font-black text-white">
                        تاریخچه سفارش‌ها
                      </h1>
                      <p className="text-xs text-[#8C949C] mt-1">
                        لیست سفارش‌های ثبت‌شده با حساب کاربری شما
                      </p>
                    </div>

                    {orders.length === 0 ? (
                      <div className="py-12 text-center space-y-3 border border-dashed border-[#2B343D] rounded-2xl">
                        <Package className="w-9 h-9 mx-auto text-[#8C949C]" />
                        <p className="text-xs text-[#8C949C]">
                          هنوز سفارشی ثبت نکرده‌اید.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {orders.map((order) => (
                          <div
                            key={order.id}
                            className="p-4 rounded-2xl bg-[#131920] border border-[#2B343D] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-black text-white">
                                  سفارش {order.id}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-[10px] font-bold text-emerald-400">
                                  ثبت‌شده
                                </span>
                              </div>
                              <p className="text-[11px] text-[#8C949C]">
                                {toPersianDigits(order.count)} قلم کالا • {order.date}
                              </p>
                            </div>
                            <div className="text-sm font-black text-[#F25A2B]">
                              {formatToman(order.total)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
