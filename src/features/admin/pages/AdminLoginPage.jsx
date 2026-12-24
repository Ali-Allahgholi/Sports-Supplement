import React, { useState } from "react";
import { useNavigate, useLocation, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { DEMO_ADMIN_CREDENTIALS } from "../../../api/auth.api";
import { USE_MOCK } from "../../../api/client";

export default function AdminLoginPage() {
  const { adminLogin, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/admin";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  if (isAdmin) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await adminLogin({ identifier, password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "خطا در ورود به پنل ادمین");
    }
  };

  const fillDemo = () => {
    setIdentifier(DEMO_ADMIN_CREDENTIALS.identifier);
    setPassword(DEMO_ADMIN_CREDENTIALS.password);
    setError("");
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#19212A] to-[#11171E] p-4 text-[#F6EBD3]"
      dir="rtl"
    >
      {/* Ambient accents matching storefront */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_30%_35%,rgba(242,90,43,0.11),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#222A33]/35 to-transparent [clip-path:polygon(5%_0,38%_0,68%_100%,35%_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10 w-full max-w-md space-y-6 rounded-3xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-6 shadow-2xl sm:p-8"
      >
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F25A2B]/40 bg-[#F25A2B]/15 text-[#F25A2B] shadow-lg shadow-[#F25A2B]/10">
            <Dumbbell className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-extrabold text-[#F6EBD3]">
            ورود به پنل مدیریت{" "}
            <span className="text-[#F25A2B]">ASN Mokamel</span>
          </h1>
          <p className="mt-1.5 text-xs text-[#8C949C]">
            برای دسترسی به بخش مدیریت فروشگاه، اطلاعات حساب ادمین را وارد کنید.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#F6EBD3]/90">
              ایمیل یا شماره موبایل
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C949C]" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="admin@asnmokamel.ir"
                dir="ltr"
                required
                className="w-full rounded-xl border border-[#2B343D] bg-[#141B22] py-3 pr-10 pl-4 text-left text-xs text-[#F6EBD3] placeholder-[#8C949C]/60 outline-none transition focus:border-[#F25A2B]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-[#F6EBD3]/90">
              رمز عبور
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C949C]" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                dir="ltr"
                required
                className="w-full rounded-xl border border-[#2B343D] bg-[#141B22] py-3 pr-10 pl-10 text-left text-xs text-[#F6EBD3] placeholder-[#8C949C]/60 outline-none transition focus:border-[#F25A2B]"
              />
              <button
                type="button"
                onClick={() => setShowPass((s) => !s)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8C949C] transition hover:text-[#F6EBD3]"
                aria-label="نمایش رمز عبور"
              >
                {showPass ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-[11px] font-medium text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F25A2B] py-3 text-xs font-extrabold text-white shadow-lg shadow-[#F25A2B]/25 transition hover:bg-[#e04d20] disabled:opacity-60"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{loading ? "در حال بررسی..." : "ورود به پنل مدیریت"}</span>
          </button>
        </form>

        {/* Demo hint (only shown in mock mode) */}
        {USE_MOCK && (
          <div className="rounded-2xl border border-[#2B343D] bg-[#141B22]/90 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#F6EBD3]">
                <Sparkles className="h-3.5 w-3.5 text-[#F25A2B]" />
                <span>اطلاعات ورود دمو</span>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="rounded-lg border border-[#F25A2B]/40 bg-[#F25A2B]/15 px-2.5 py-1 text-[10px] font-bold text-[#F25A2B] transition hover:bg-[#F25A2B] hover:text-white"
              >
                تکمیل خودکار
              </button>
            </div>
            <div
              className="mt-2 space-y-1 text-[11px] text-[#8C949C]"
              dir="ltr"
            >
              <p className="text-left">
                Email:{" "}
                <span className="font-mono text-[#F6EBD3]">
                  {DEMO_ADMIN_CREDENTIALS.identifier}
                </span>
              </p>
              <p className="text-left">
                Password:{" "}
                <span className="font-mono text-[#F6EBD3]">
                  {DEMO_ADMIN_CREDENTIALS.password}
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C949C] transition hover:text-[#F6EBD3]"
          >
            <ArrowRight className="h-3.5 w-3.5" />
            <span>بازگشت به صفحه اصلی فروشگاه</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
