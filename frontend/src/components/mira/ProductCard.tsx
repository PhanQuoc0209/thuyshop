"use client";

import React, { useState } from "react";
import { Product, formatVND } from "@/lib/api";
import { ShoppingBag, ChevronLeft, ChevronRight, Zap, Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
}

export default function ProductCard({ product, onOpenDetail }: ProductCardProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  const images = product.images && product.images.length > 0 ? product.images : [product.primary_image];
  const secondImage = images.length > 1 ? images[1] : images[0];

  const handlePrevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveImgIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenDetail(product);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenDetail(product);
  };

  const cleanName = product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "");

  return (
    <div className="reveal-on-scroll bg-white border border-[#EAE6E1] flex flex-col group transition-all duration-300 hover:shadow-md">
      {/* Dual Visual Container matching Image 3: Left lifestyle / in-context shot + Right packshot with dots */}
      <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[#EAE6E1] bg-[#FAF8F5]">
        {/* Left Visual: Lifestyle / Angle image with elegant script overlay (Image 3) - NO rounded corners */}
        <div
          onClick={() => onOpenDetail(product)}
          className="relative aspect-square sm:aspect-auto sm:h-[290px] overflow-hidden bg-[#FAF7F2] border-b sm:border-b-0 sm:border-r border-[#EAE6E1] cursor-pointer group/left p-3 flex items-center justify-center"
        >
          <img
            src={images[0]}
            alt={cleanName}
            className="w-full h-full object-contain transition-transform duration-700 group-hover/left:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
            }}
          />

          {/* Chic branding watermark like Image 3 (e.g. "Vanity Case" / "Embroidery") */}
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="font-serif italic text-xs tracking-wider text-[#5A3825] font-medium drop-shadow-xs">
              Thúy Shop
            </span>
          </div>

          {product.badge && (
            <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
              <span className="text-[10px] font-bold text-white bg-[#5A3825] px-2 py-0.5 tracking-wider uppercase">
                {product.badge}
              </span>
            </div>
          )}
        </div>

        {/* Right Visual: Product Packshot with carousel navigation & dots (Image 3) - NO rounded corners */}
        <div
          onClick={() => onOpenDetail(product)}
          className="relative aspect-square sm:aspect-auto sm:h-[290px] overflow-hidden bg-white cursor-pointer group/right p-3 flex flex-col justify-between items-center"
        >
          {/* Quick-view Eye Button (Mắt xem) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/95 hover:bg-[#FAF8F5] text-[#4A3324] border border-[#EAE6E1] shadow-xs flex items-center justify-center cursor-pointer transition hover:scale-105"
            title="Xem chi tiết & Chọn màu"
            aria-label="Xem chi tiết & Chọn màu"
          >
            <Eye className="w-4 h-4 text-[#4A3324]" />
          </button>

          <div className="relative w-full h-[240px] flex items-center justify-center">
            <img
              src={images[activeImgIndex] || secondImage}
              alt={cleanName}
              className="w-full h-full object-contain transition-transform duration-500 group-hover/right:scale-105"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
              }}
            />

            {/* Arrows on hover if multiple images */}
            {images.length > 1 && (
              <div className="absolute inset-x-1 inset-y-0 flex items-center justify-between opacity-0 group-hover/right:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={handlePrevImg}
                  className="w-7 h-7 bg-white/90 hover:bg-white text-[#3D2B1F] shadow-sm flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImg}
                  className="w-7 h-7 bg-white/90 hover:bg-white text-[#3D2B1F] shadow-sm flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Dots Indicator beneath product packshot like Image 3 */}
          {images.length > 1 ? (
            <div className="flex items-center gap-1.5 pb-2">
              {images.slice(0, 5).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImgIndex(idx);
                  }}
                  className={`h-1.5 transition-all cursor-pointer ${
                    activeImgIndex === idx ? "w-4 bg-[#5A3825]" : "w-1.5 bg-[#D8CCC0]"
                  }`}
                />
              ))}
            </div>
          ) : (
            <div className="h-4" />
          )}
        </div>
      </div>

      {/* Info & Action Row matching Image 3 */}
      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 bg-white">
        <div>
          {/* Product Title in Uppercase */}
          <h3
            onClick={() => onOpenDetail(product)}
            className="font-sans font-semibold text-xs sm:text-sm text-[#3D2B1F] uppercase tracking-wide text-center line-clamp-2 hover:text-[#7A4B28] transition cursor-pointer"
          >
            {cleanName}
          </h3>

          {/* Price */}
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-sm sm:text-base font-bold text-[#5A3825]">
              {formatVND(product.price)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-xs text-[#A89F91] line-through">
                {formatVND(product.regular_price)}
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons: "Mắt xem chi tiết", "Thêm vào giỏ" và "Mua ngay" */}
        <div className="mt-4 pt-3 border-t border-[#F0ECE7] flex items-center gap-2">
          {/* Quick View Eye Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="p-2.5 border border-[#EAE6E1] bg-[#FAF8F5] text-[#55473F] hover:bg-[#EAE6E1] hover:text-[#3D2B1F] transition flex items-center justify-center cursor-pointer shrink-0"
            title="Xem chi tiết & Chọn màu"
            aria-label="Xem chi tiết & Chọn màu"
          >
            <Eye className="w-4 h-4 text-[#4A3324]" />
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 py-2.5 px-2 border border-[#4A3324] text-[#4A3324] hover:bg-[#FAF7F2] font-sans text-[11px] uppercase tracking-wider font-medium transition flex items-center justify-center gap-1.5 cursor-pointer"
            title="Chọn màu & Thêm vào giỏ"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Thêm giỏ</span>
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="flex-1 py-2.5 px-2 bg-[#4A3324] hover:bg-[#342419] text-white font-sans text-[11px] uppercase tracking-wider font-medium transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            title="Chọn màu & Mua ngay"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Mua ngay</span>
          </button>
        </div>
      </div>
    </div>
  );
}
