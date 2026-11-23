"use client";

import React, { useState } from "react";
import { Product, formatVND } from "@/lib/api";
import { Sparkles, ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface SpotlightSliderProps {
  products: Product[];
  onOpenDetail: (product: Product) => void;
}

export default function SpotlightSlider({ products, onOpenDetail }: SpotlightSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { addToCart } = useCart();

  const featuredList = products.filter((p) => p.is_featured);
  const items = featuredList.length > 0 ? featuredList : products;

  if (items.length === 0) return null;

  const current = items[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="py-16 md:py-24 bg-[#F4EFEA] border-b border-[#E8DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#633917] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#E8DFD5]">
              <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
              <span>Tiêu Điểm Dạ Hội</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
              Sản phẩm nổi bật ೀ
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white border border-[#E8DFD5] hover:bg-[#633917] hover:text-white hover:border-[#633917] text-[#3D230D] flex items-center justify-center transition shadow-xs cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-[#633917]">
              0{currentIndex + 1} / {items.length < 10 ? `0${items.length}` : items.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white border border-[#E8DFD5] hover:bg-[#633917] hover:text-white hover:border-[#633917] text-[#3D230D] flex items-center justify-center transition shadow-xs cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Featured Card Showcase - object-contain so bag is not cut */}
        <div className="bg-white rounded-3xl border border-[#E8DFD5] p-6 sm:p-8 md:p-10 shadow-lg grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 relative aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] border border-[#E8DFD5] p-4 flex items-center justify-center">
            <img
              src={current.primary_image}
              alt={current.name}
              className="w-full h-full object-contain drop-shadow-md"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/products/tui-1.jpg";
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
              {current.name}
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
