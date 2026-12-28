import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function DarkSlateBackground({
  children,
  image,
  isHero = false,
  className = "",
}) {
  const imageRef = useRef(null);

  useEffect(() => {
    if (!image || !imageRef.current) return;

    const ctx = gsap.context(() => {
      // Keep perfect vertical centering while animating vertical float
      gsap.set(imageRef.current, { yPercent: -50, y: 0 });

      // Smooth fade-in when switching product image
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 0.9, scale: 1, duration: 0.45, ease: "power2.out" },
      );

      // Pure up and down floating animation (bobbing)
      gsap.to(imageRef.current, {
        y: -24,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });

    return () => ctx.revert();
  }, [image]);

  return (
    <div
      className={`relative w-full bg-[#161D25] bg-gradient-to-br from-[#161D25] via-[#1A222B] to-[#1E262F] text-[#F6EBD3] selection:bg-[#F25A2B] selection:text-white ${
        isHero
          ? "min-h-screen overflow-x-hidden sm:h-screen sm:max-h-screen sm:overflow-hidden"
          : "min-h-screen overflow-x-hidden"
      } ${className}`}
      style={{ fontFamily: "Vazirmatn, Jost, system-ui, sans-serif" }}
      dir="rtl"
    >
      {/* soft glow behind the left side */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_32%_45%,rgba(70,84,100,0.30),transparent_60%)]"
      />

      {/* diagonal band mirrored for RTL */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#2B343D] to-[#222A33] opacity-90 [clip-path:polygon(8%_0,45%_0,78%_100%,41%_100%)]"
      />

      {/* product image (pure supplement image with vertical floating animation on the left side) */}
      {image && (
        <img
          ref={imageRef}
          src={image}
          alt="مکمل ورزشی ASN"
          aria-hidden="true"
          className="pointer-events-none fixed hidden left-[4%] top-1/2 h-[118%] object-cover opacity-90 mix-blend-lighten sm:block [mask-image:radial-gradient(ellipse_at_50%_50%,#000_52%,transparent_78%)] will-change-transform"
        />
      )}

      {/* right vignette to keep Persian text readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[linear-gradient(270deg,rgba(22,29,37,0.85)_0%,transparent_45%)]"
      />

      {/* global application content container */}
      <div
        className={`relative z-10 w-full flex flex-col ${
          isHero
            ? "min-h-screen sm:h-screen sm:max-h-screen sm:overflow-hidden"
            : "min-h-screen"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
