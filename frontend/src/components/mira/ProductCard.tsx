"use client";

import React, { useState } from "react";
import { Product, formatVND } from "@/lib/api";
import { Sparkles, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export default function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const { addToCart } = useCart();
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const images = product.images && product.images.length > 0 ? product.images : [product.primary_image];

  const handlePrevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.primary_image,
      variant: "Tiêu chuẩn",
      customText: "",
      quantity: 1,
    });
  };

  return (
    <div className="reveal-on-scroll bg-white rounded-3xl border border-[#E8DFD5] shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col group">
      {/* Media Container - object-contain with gentle background so NO PART OF THE BAG IS CUT OR HIDDEN */}
      <div className="relative aspect-square bg-[#FAF7F2] p-4 flex items-center justify-center overflow-hidden">
        <img
          src={images[activeImgIndex]}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 cursor-pointer drop-shadow-sm"
          onClick={() => onOpenDetail(product)}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/products/tui-1.jpg";
          }}
        />

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.badge && (
            <span className="px-3 py-1 text-[11px] font-bold text-white bg-[#633917] rounded-full uppercase tracking-wider shadow-sm">
              {product.badge}
            </span>
          )}
          {product.collection && (
            <span className="px-2.5 py-0.5 text-[10px] font-semibold text-[#633917] bg-white/90 backdrop-blur-xs rounded-full border border-[#E8DFD5] shadow-xs">
              {product.collection}
            </span>
          )}
        </div>

        {/* Carousel Navigation Arrows if multiple images */}
        {images.length > 1 && (
          <div className="absolute inset-y-0 inset-x-2 flex items-center justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handlePrevImg}
              className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#3D230D] shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImg}
              className="pointer-events-auto w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#3D230D] shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bullet Pagination Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-1.5 z-10">
            {images.slice(0, 6).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImgIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  activeImgIndex === idx ? "w-5 bg-[#633917]" : "w-1.5 bg-[#D8CCC0]"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="p-5 flex flex-col flex-1 justify-between bg-white border-t border-[#F4EFEA]">
        <div>
          <div className="text-xs text-[#8E5B32] font-semibold uppercase tracking-wider mb-1">
            {product.category}
          </div>
          <h3
            onClick={() => onOpenDetail(product)}
            className="font-serif font-bold text-base text-[#3D230D] line-clamp-2 hover:text-[#633917] transition cursor-pointer"
          >
            {product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "")}
          </h3>
          <p className="mt-1.5 text-xs text-[#6B5E57] line-clamp-2 leading-relaxed">
            {product.short_description}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="mt-4 pt-4 border-t border-[#E8DFD5] flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-[#633917]">
              {formatVND(product.price)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-xs text-[#A89F91] line-through">
                {formatVND(product.regular_price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDetail(product)}
              className="px-3.5 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE8DE] border border-[#E8DFD5] text-[#3D230D] text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
              <span>Xem mẫu</span>
            </button>

            <button
              type="button"
              onClick={handleQuickAdd}
              className="p-2.5 rounded-xl bg-[#633917] hover:bg-[#502A0B] text-white transition shadow-sm cursor-pointer"
              title="Thêm vào giỏ"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
