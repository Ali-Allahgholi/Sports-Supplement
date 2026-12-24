import React from "react";
import { PackageOpen } from "lucide-react";

export default function EmptyState({
  icon: Icon = PackageOpen,
  title = "موردی یافت نشد",
  description = "با فیلتر یا عبارت جستجوی دیگری امتحان کنید.",
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#2B343D] bg-[#141B22]/60 px-6 py-14 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2B343D] bg-[#1C252E] text-[#8C949C]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="text-sm font-bold text-[#F6EBD3]">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs text-[#8C949C] leading-relaxed">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
