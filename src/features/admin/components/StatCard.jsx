import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendUp = true,
  accent = "orange",
}) {
  const accentStyles = {
    orange: "bg-[#F25A2B]/15 text-[#F25A2B] border-[#F25A2B]/30",
    emerald: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    amber: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    sky: "bg-sky-500/15 text-sky-400 border-sky-500/30",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#2B343D] bg-gradient-to-b from-[#1C252E] to-[#141B22] p-5 transition-colors hover:border-[#F25A2B]/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-8 h-24 w-24 rounded-full bg-[#F25A2B]/[0.05] blur-2xl transition-opacity group-hover:opacity-100"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <p className="text-xs font-medium text-[#8C949C] truncate">{title}</p>
          <p className="text-2xl font-extrabold tracking-tight text-[#F6EBD3]">
            {value}
          </p>
        </div>
        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
              accentStyles[accent] || accentStyles.orange
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {(subtitle || trend) && (
        <div className="relative mt-4 flex items-center justify-between gap-2 pt-3 border-t border-[#2B343D]/70 text-[11px]">
          {trend ? (
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                trendUp ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {trendUp ? (
                <TrendingUp className="h-3.5 w-3.5" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5" />
              )}
              {trend}
            </span>
          ) : (
            <span />
          )}
          {subtitle && (
            <span className="text-[#8C949C] truncate">{subtitle}</span>
          )}
        </div>
      )}
    </div>
  );
}
