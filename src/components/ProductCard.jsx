import React from "react";

export default function ProductCard({
  image = "./creatine-card.jpg",
  title = ["Creatine", "5000"],
  subtitle = "100% pure micronized",
  price,
  href = "#",
  onSelect,
}) {
  return (
    <article
      onClick={onSelect}
      className="group relative isolate aspect-[175/240] w-full max-w-[185px] overflow-hidden rounded-[16px] bg-gradient-to-b from-[#222A34] via-[#1A222B] to-[#131920] text-[#F6EBD3] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_35px_-8px_rgba(242,90,43,0.32)] cursor-pointer select-none border border-[#2F3A46] hover:border-[#F25A2B]/80"
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      {/* Subtle top neon accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-l from-[#F25A2B] via-[#F25A2B]/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
      />

      {/* Ambient background hover glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#F25A2B]/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Top Floating Price Badge */}
      {price && (
        <div className="absolute top-2 left-2 z-10">
          <span className="text-[10px] font-sans font-bold tracking-normal px-2 py-0.5 rounded-full bg-[#121820]/90 backdrop-blur-md text-[#F25A2B] border border-[#2F3A46] shadow-sm">
            {price}
          </span>
        </div>
      )}

      {/* Product Image Container with Zoom Effect */}
      <div className="absolute inset-x-1.5 top-1.5 aspect-square overflow-hidden rounded-[12px] bg-[#0E1318] border border-white/5 shadow-inner">
        <img
          src={image}
          alt={`${title.join(" ")}`}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
        />
        {/* Soft bottom vignette on image blending into card */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A222B] via-transparent to-transparent pointer-events-none opacity-80" />
      </div>

      {/* Bottom Content Area */}
      <div className="absolute inset-x-0 bottom-0 p-3 pt-1.5 text-right">
        <div className="flex items-end justify-between gap-1.5">
          <div className="min-w-0 flex-1">
            <h2 className="m-0 text-[14px] sm:text-[15px] font-black leading-[1.2] text-[#F6EBD3] group-hover:text-white drop-shadow-sm truncate transition-colors">
              {title[0]}
              <br />
              <span className="font-bold text-[#F25A2B] text-[12px] tracking-normal">
                {title[1]}
              </span>
            </h2>
            <p className="mt-0.5 text-[9.5px] text-[#8C949C] font-medium line-clamp-1 truncate group-hover:text-[#A8B2BC] transition-colors">
              {subtitle}
            </p>
          </div>

          {/* Action Button */}
          <a
            href={href}
            onClick={(e) => {
              if (onSelect) {
                e.preventDefault();
                e.stopPropagation();
                onSelect();
              }
            }}
            aria-label={`مشاهده ${title.join(" ")}`}
            className="grid h-[32px] w-[32px] flex-none place-items-center rounded-full bg-[#F25A2B] text-white shadow-[0_4px_12px_rgba(242,90,43,0.35)] transition-all duration-200 group-hover:bg-[#FF6A39] group-hover:scale-110 group-hover:shadow-[0_6px_16px_rgba(242,90,43,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F25A2B] cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[13px] w-[13px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
            >
              <path d="M17 17 7 7M16 7H7v9" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
