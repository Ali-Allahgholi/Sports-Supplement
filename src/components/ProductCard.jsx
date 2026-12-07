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
      className="group relative aspect-[175/235] w-full max-w-[190px] cursor-pointer select-none transition-transform duration-300 hover:-translate-y-1.5"
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      {/* Shared SVG ClipPath for exact rounded-notch + concave fillets (100% transparent cutout) */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="asn-product-card-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.1143,0 L 0.8857,0 A 0.1143,0.0851 0 0 1 1,0.0851 L 1,0.9149 A 0.1143,0.0851 0 0 1 0.8857,1 L 0.3771,1 A 0.0914,0.0681 0 0 1 0.2857,0.9319 L 0.2857,0.8808 A 0.1257,0.0936 0 0 0 0.1600,0.7872 L 0.0914,0.7872 A 0.0914,0.0681 0 0 1 0,0.7191 L 0,0.0851 A 0.1143,0.0851 0 0 1 0.1143,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main Card Body */}
      <div
        className="relative h-full w-full overflow-hidden bg-[#0E1318]"
        style={{
          clipPath: "url(#asn-product-card-clip)",
          WebkitClipPath: "url(#asn-product-card-clip)",
        }}
      >
        {/* Full-bleed Product Image */}
        <img
          src={image}
          alt={title.join(" ")}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Dark Gradient Overlay for crisp text readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/55 to-black/20"
        />

        {/* Top-Left Price Pill Badge */}
        {price && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1C252E]/85 backdrop-blur-md border border-[#F25A2B]/45 text-[10px] font-bold text-[#F6EBD3]">
              {price}
            </span>
          </div>
        )}

        {/* Bottom-Right Text Content (leaves space on left for cutout button) */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 pl-[58px] text-right">
          <h2 className="m-0 text-[13.5px] sm:text-[14.5px] font-black leading-[1.3] text-[#F25A2B] group-hover:text-[#FF784D] transition-colors line-clamp-2">
            {title.join(" ")}
          </h2>
          <p className="mt-1 text-[10px] text-[#A8B2BC] font-medium leading-relaxed line-clamp-2 group-hover:text-[#D0D7DE] transition-colors">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Circular Action Button inside the Bottom-Left Cutout */}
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
        className="absolute bottom-[2px] left-[2px] z-30 grid h-[40px] w-[40px] place-items-center rounded-full bg-[#F25A2B] text-white transition-all duration-200 group-hover:bg-[#FF6A39] group-hover:scale-105 cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[16px] w-[16px] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5"
        >
          <path d="M17 17 7 7M16 7H7v9" />
        </svg>
      </a>
    </article>
  );
}
