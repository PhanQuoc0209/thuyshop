"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Product, formatVND } from "@/lib/api";
import { ChevronLeft, ChevronRight, ShoppingBag, Eye, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

interface SpotlightSliderProps {
  products: Product[];
  onOpenDetail: (product: Product) => void;
}

export default function SpotlightSlider({ products, onOpenDetail }: SpotlightSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();
  const router = useRouter();

  const items = [...products].sort((a, b) => a.id - b.id);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  }, [items.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  }, [items.length]);

  // Autoplay every 4s
  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, items.length, handleNext]);

  if (items.length === 0) return null;

  const current = items[currentIndex];
  const cleanName = current.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "");

  const handleAddToCart = () => {
    addToCart({
      productId: current.id,
      name: current.name,
      price: current.price,
      image: current.primary_image,
      variant: "Tiêu chuẩn",
      customText: "",
      quantity: 1,
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: current.id,
      name: current.name,
      price: current.price,
      image: current.primary_image,
      variant: "Tiêu chuẩn",
      customText: "",
      quantity: 1,
    });
    router.push("/checkout");
  };

  return (
    <section id="spotlight" className="py-14 md:py-20 bg-white border-b border-[#EAE6E1] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header: Left-aligned clean title like Image 4 */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#3D2B1F] tracking-tight">
            Sản phẩm nổi bật
          </h2>
        </div>

        {/* 50/50 Split Showcase matching Image 4 - NO rounded corners */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 border border-[#EAE6E1] bg-white transition-all duration-500"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left Column: High-fashion Lifestyle Photo (Image 4) - Sharp corners */}
          <div className="lg:col-span-6 relative aspect-square sm:aspect-4/3 lg:aspect-auto lg:min-h-[500px] overflow-hidden bg-[#FAF7F2] border-b lg:border-b-0 lg:border-r border-[#EAE6E1]">
            <img
              src="/images/mira/13-scaled.webp"
              alt="Sản phẩm nổi bật - Thúy Shop"
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                (e.target as HTMLImageElement).src = current.primary_image || "/images/products/tui-v3-1.jpg";
              }}
            />
          </div>

          {/* Right Column: Soft light-gray container with bag packshot & controls (Image 4) */}
          <div className="lg:col-span-6 relative bg-[#ECEAE5] p-6 sm:p-10 flex flex-col justify-between items-center text-center">
            {/* Product Title at top in clean uppercase like Image 4 */}
            <div className="w-full">
              <h3
                onClick={() => onOpenDetail(current)}
                className="font-sans font-semibold text-xs sm:text-sm text-[#3D2B1F] uppercase tracking-wider line-clamp-2 hover:text-[#7A4B28] transition cursor-pointer"
              >
                {cleanName}
              </h3>
              <p className="mt-1 text-sm sm:text-base font-bold text-[#5A3825]">
                {formatVND(current.price)}
              </p>
            </div>

            {/* Center Packshot with Left/Right chevrons like Image 4 */}
            <div className="relative w-full my-6 flex items-center justify-between">
              {/* Left arrow */}
              <button
                type="button"
                onClick={handlePrev}
                className="p-2 text-[#3D2B1F] hover:text-[#7A4B28] transition cursor-pointer z-10"
                aria-label="Previous product"
              >
                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>

              {/* Handbag photo - object-contain, sharp corners */}
              <div
                onClick={() => onOpenDetail(current)}
                className="relative w-48 sm:w-64 md:w-72 aspect-square flex items-center justify-center cursor-pointer group"
              >
                <img
                  key={current.id}
                  src={current.primary_image}
                  alt={cleanName}
                  className="w-full h-full object-contain drop-shadow-sm transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                  }}
                />
              </div>

              {/* Right arrow */}
              <button
                type="button"
                onClick={handleNext}
                className="p-2 text-[#3D2B1F] hover:text-[#7A4B28] transition cursor-pointer z-10"
                aria-label="Next product"
              >
                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
              </button>
            </div>

            {/* Bottom Controls & Dots like Image 4 */}
            <div className="w-full flex flex-col items-center gap-4">
              {/* Dots / Dash indicators */}
              <div className="flex items-center gap-1.5">
                {items.slice(0, 5).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1.5 transition-all cursor-pointer ${
                      currentIndex % 5 === idx ? "w-6 bg-[#4A3324]" : "w-1.5 bg-[#B8B0A8]"
                    }`}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenDetail(current)}
                  className="px-5 py-2.5 bg-white border border-[#4A3324] text-[#4A3324] hover:bg-[#4A3324] hover:text-white font-sans text-xs uppercase tracking-wider font-medium transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem chi tiết</span>
                </button>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="px-5 py-2.5 bg-white border border-[#4A3324] text-[#4A3324] hover:bg-[#4A3324] hover:text-white font-sans text-xs uppercase tracking-wider font-medium transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Thêm giỏ</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="px-6 py-2.5 bg-[#4A3324] hover:bg-[#342419] text-white font-sans text-xs uppercase tracking-wider font-medium transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Mua ngay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
