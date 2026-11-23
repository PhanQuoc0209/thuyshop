"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Product, formatVND } from "@/lib/api";
import { Sparkles, ChevronLeft, ChevronRight, ShoppingBag, Pause, Play } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface SpotlightSliderProps {
  products: Product[];
  onOpenDetail: (product: Product) => void;
}

export default function SpotlightSlider({ products, onOpenDetail }: SpotlightSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { addToCart } = useCart();

  // Strict ascending order so Mẫu 1 (Túi 1) is always first
  const items = [...products].sort((a, b) => a.id - b.id);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  }, [items.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  }, [items.length]);

  // Autoplay every 3 seconds (3000ms) - faster than 5s as requested
  useEffect(() => {
    if (isPaused || items.length <= 1) return;

    const timer = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused, items.length, handleNext]);

  if (items.length === 0) return null;

  const current = items[currentIndex];

  return (
    <section className="py-16 md:py-24 bg-[#F4EFEA] border-b border-[#E8DFD5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="reveal-on-scroll">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#633917] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#E8DFD5]">
              <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
              <span>Tiêu Điểm Dạ Hội</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
              Sản phẩm nổi bật ೀ
            </h2>
          </div>

          {/* Navigation Controls & Progress Indicator */}
          <div className="reveal-on-scroll reveal-delay-1 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white border border-[#E8DFD5] hover:bg-[#633917] hover:text-white hover:border-[#633917] text-[#3D230D] flex items-center justify-center transition shadow-xs cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex flex-col items-center min-w-16">
              <span className="text-xs font-bold text-[#633917]">
                {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1} /{" "}
                {items.length < 10 ? `0${items.length}` : items.length}
              </span>
              {/* 3-second progress bar animation */}
              <div className="w-16 h-1 bg-[#E8DFD5] rounded-full mt-1.5 overflow-hidden">
                <div
                  key={`${currentIndex}-${isPaused}`}
                  className={`h-full bg-[#633917] rounded-full ${
                    !isPaused ? "animate-progress" : ""
                  }`}
                  style={{
                    animationDuration: "3000ms",
                    animationTimingFunction: "linear",
                    animationFillMode: "forwards",
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white border border-[#E8DFD5] hover:bg-[#633917] hover:text-white hover:border-[#633917] text-[#3D230D] flex items-center justify-center transition shadow-xs cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="w-9 h-9 rounded-full bg-white border border-[#E8DFD5] hover:bg-[#EFE8DE] text-[#8E5B32] flex items-center justify-center transition shadow-xs text-xs"
              title={isPaused ? "Tiếp tục chạy tự động" : "Tạm dừng tự động"}
            >
              {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Featured Card Showcase with pause on hover */}
        <div
          className="reveal-on-scroll reveal-delay-2 bg-white rounded-3xl border border-[#E8DFD5] p-6 sm:p-8 md:p-10 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center transition-all duration-500"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Bag Image with object-contain to never cut off handles/chains */}
          <div className="md:col-span-5 relative aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#E8DFD5] p-4 flex items-center justify-center group">
            <img
              key={current.primary_image}
              src={current.primary_image}
              alt={current.name}
              className="w-full h-full object-contain drop-shadow-md transition-all duration-500 group-hover:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
              }}
            />
            {current.badge && (
              <span className="absolute top-4 left-4 bg-[#633917] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {current.badge}
              </span>
            )}
          </div>

          <div className="md:col-span-7 space-y-4">
            <span className="text-xs font-bold text-[#8E5B32] uppercase tracking-wider">
              {current.category} • {current.collection || "Signature Collection"}
            </span>

            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#3D230D]">
              {current.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "")}
            </h3>

            <p className="text-sm text-[#6B5E57] leading-relaxed">
              {current.short_description || current.description}
            </p>

            <div className="pt-2 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#633917]">
                {formatVND(current.price)}
              </span>
              {current.regular_price > current.price && (
                <span className="text-sm text-[#A89F91] line-through">
                  {formatVND(current.regular_price)}
                </span>
              )}
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenDetail(current)}
                className="px-6 py-3 rounded-xl bg-[#633917] hover:bg-[#502A0B] text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#BE185D]" />
                <span>Xem chi tiết & Tùy biến</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  addToCart({
                    productId: current.id,
                    name: current.name,
                    price: current.price,
                    image: current.primary_image,
                    variant: "Tiêu chuẩn",
                    customText: "",
                    quantity: 1,
                  })
                }
                className="px-5 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE8DE] border border-[#E8DFD5] text-[#3D230D] font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Thêm vào giỏ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
