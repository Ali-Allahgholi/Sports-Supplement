import React, { useState, useEffect, useRef } from "react";
import ProductCard from "./ProductCard";

export default function CategorySlider({
  items = [],
  onSelectProduct,
  intervalMs = 3500,
  initialDelayMs = 0,
}) {
  const [visibleCount, setVisibleCount] = useState(() => {
    if (typeof window === "undefined") return 5;
    if (window.innerWidth >= 1024) return 5;
    if (window.innerWidth >= 768) return 4;
    if (window.innerWidth >= 640) return 3;
    return 2;
  });

  const [index, setIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const resetTimeoutRef = useRef(null);

  // Update visible card count on resize
  useEffect(() => {
    const updateCount = () => {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCount(5);
      else if (w >= 768) setVisibleCount(4);
      else if (w >= 640) setVisibleCount(3);
      else setVisibleCount(2);
    };
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const total = items.length;
  // Duplicate items for seamless infinite loop
  const trackItems = total > visibleCount ? [...items, ...items] : items;

  // Auto-advance slider every intervalMs
  useEffect(() => {
    if (total <= visibleCount || isPaused) return;

    let intervalId = null;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setWithTransition(true);
        setIndex((prev) => prev + 1);
      }, intervalMs);
    }, initialDelayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [total, visibleCount, isPaused, intervalMs, initialDelayMs]);

  // Seamlessly reset to 0 after reaching the duplicated set
  useEffect(() => {
    if (total <= visibleCount) return;
    if (index >= total) {
      resetTimeoutRef.current = setTimeout(() => {
        setWithTransition(false);
        setIndex(0);
      }, 930);
    }
    return () => {
      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
    };
  }, [index, total, visibleCount]);

  if (total === 0) return null;

  const trackWidthPercent = (trackItems.length / visibleCount) * 100;
  const cardWidthPercent = 100 / trackItems.length;
  // Positive translateX in RTL shifts items to the right
  const translatePercent = (index / trackItems.length) * 100;

  return (
    <div
      className="relative w-full overflow-x-clip py-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      dir="rtl"
    >
      <div
        className="flex items-stretch will-change-transform"
        style={{
          width: `${trackWidthPercent}%`,
          transform: `translateX(${translatePercent}%)`,
          transition: withTransition
            ? "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
        }}
      >
        {trackItems.map((prod, idx) => (
          <div
            key={`${prod.id}-${idx}`}
            style={{ width: `${cardWidthPercent}%` }}
            className="px-1.5 flex justify-center shrink-0"
          >
            <ProductCard
              image={prod.image}
              title={prod.title}
              subtitle={prod.subtitle}
              price={prod.price}
              onSelect={() => onSelectProduct(prod)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
