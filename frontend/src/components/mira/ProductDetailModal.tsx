"use client";

import React, { useState } from "react";
import { Product, formatVND } from "@/lib/api";
import { X, Sparkles, Check, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

const DEFAULT_VARIANTS = ["Nâu Tây Classic", "Trắng Kem", "Hồng Nude Pastel", "Đen Huyền Bí"];

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();

  const [selectedVariant, setSelectedVariant] = useState(DEFAULT_VARIANTS[0]);
  const [customText, setCustomText] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.primary_image];

  const handleAddToCart = (directCheckout = false) => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: images[selectedImage] || product.primary_image,
      variant: selectedVariant,
      customText: customText.trim(),
      quantity,
    });

    onClose();

    if (directCheckout) {
      router.push("/checkout");
    } else {
      setIsCartOpen(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 md:p-8 animate-in fade-in">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden z-10 border border-[#E8DFD5] my-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FAF7F2] hover:bg-[#EFE8DE] text-[#3D230D] flex items-center justify-center transition shadow-sm cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          {/* Left Media Column */}
          <div className="md:col-span-6 p-6 bg-[#FAF7F2] flex flex-col justify-between border-r border-[#E8DFD5]">
            {/* Main Image with Personalized Text Preview Overlay */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-inner border border-[#E8DFD5]">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/mira/prod-mira-ig1.png";
                }}
              />

              {/* Live Embroidery / Engraving Preview Tag */}
              {customText.trim() && (
                <div className="absolute bottom-6 inset-x-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl border border-[#BE185D]/30 shadow-lg flex items-center justify-between animate-in zoom-in-95">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#BE185D]" />
                    <span className="text-xs text-[#6B5E57] font-medium">Khắc chữ:</span>
                    <span className="font-serif italic font-bold text-sm text-[#633917]">
                      &ldquo;{customText}&rdquo;
                    </span>
                  </div>
                  <span className="text-[10px] text-[#BE185D] font-bold uppercase tracking-wider">
                    FREE ೀ
                  </span>
                </div>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition cursor-pointer ${
                      selectedImage === idx ? "border-[#633917] ring-2 ring-[#633917]/20" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="mt-4 pt-4 border-t border-[#E8DFD5] flex items-center justify-around text-[11px] text-[#6B5E57]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#633917]" />
                <span>Bảo hành khóa 12 tháng</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#633917]" />
                <span>Giao toàn quốc 2-4 ngày</span>
              </div>
            </div>
          </div>

          {/* Right Product Details & Customization Options */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8E5B32]">
                  {product.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#3D230D] mt-1">
                  {product.name}
                </h2>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-[#633917]">
                    {formatVND(product.price)}
                  </span>
                  {product.regular_price > product.price && (
                    <span className="text-sm text-[#A89F91] line-through">
                      {formatVND(product.regular_price)}
                    </span>
                  )}
                </div>
              </div>

              {/* Colorway / Variant Selector */}
              <div>
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-2">
                  Màu sắc / Phiên bản: <span className="text-[#633917]">{selectedVariant}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {DEFAULT_VARIANTS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`px-3 py-2 text-xs rounded-xl border text-left font-medium transition flex items-center justify-between cursor-pointer ${
                        selectedVariant === v
                          ? "border-[#633917] bg-[#633917]/5 text-[#633917] font-semibold"
                          : "border-[#E8DFD5] text-[#55473F] hover:bg-[#FAF7F2]"
                      }`}
                    >
                      <span>{v}</span>
                      {selectedVariant === v && <Check className="w-3.5 h-3.5 text-[#633917]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Embroidery / Engraving Input */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD5] space-y-2">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#3D230D] uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#BE185D]" />
                    <span>Nội dung khắc tên / thêu tên</span>
                  </label>
                  <span className="text-[11px] font-semibold text-[#BE185D]">Miễn phí</span>
                </div>
                <input
                  type="text"
                  maxLength={30}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="VD: Thu Trang ೀ, Hải Yến 1998, ..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8DFD5] bg-white text-sm text-[#3D230D] focus:outline-none focus:ring-2 focus:ring-[#633917]/30"
                />
                <p className="text-[11px] text-[#786C64]">
                  💡 Nghệ nhân Mira sẽ thêu hoặc khắc laser theo phông chữ nghệ thuật Citadel Script sang trọng.
                </p>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-[#3D230D] uppercase tracking-wider">
                  Số lượng:
                </span>
                <div className="flex items-center border border-[#E8DFD5] rounded-xl overflow-hidden bg-[#FAF7F2]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center text-sm font-bold text-[#55473F] hover:bg-[#EFE8DE] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-[#3D230D]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-9 h-9 flex items-center justify-center text-sm font-bold text-[#55473F] hover:bg-[#EFE8DE] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-[#E8DFD5] flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                className="flex-1 py-3.5 px-4 rounded-xl border-2 border-[#633917] text-[#633917] hover:bg-[#633917]/5 font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Thêm vào giỏ hàng</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddToCart(true)}
                className="flex-1 py-3.5 px-4 rounded-xl bg-[#633917] hover:bg-[#502A0B] text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Đặt hàng ngay</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
