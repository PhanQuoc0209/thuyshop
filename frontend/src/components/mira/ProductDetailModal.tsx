"use client";

import React, { useState } from "react";
import { Product, formatVND } from "@/lib/api";
import { X, Sparkles, Check, ShoppingBag, ShieldCheck, Truck, MessageSquare } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useChat } from "@/context/ChatContext";
import { useRouter } from "next/navigation";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

const DEFAULT_VARIANTS = ["Phiên bản Tiêu Chuẩn", "Bản Cao Cấp Đính Kèm Quai Ngọc", "Bản Giới Hạn Tặng Kèm Hộp"];

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();
  const { openChatWithProduct } = useChat();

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
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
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
          {/* Left Media Column - object-contain with gentle background */}
          <div className="md:col-span-6 p-6 bg-[#FAF7F2] flex flex-col justify-between border-r border-[#E8DFD5]">
            {/* Main Image with Personalized Text Preview Overlay */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-inner border border-[#E8DFD5] p-3 flex items-center justify-center">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain drop-shadow-sm"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                }}
              />
            </div>

            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className="flex items-center gap-2.5 mt-4 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition cursor-pointer p-1 bg-white ${
                      selectedImage === idx ? "border-[#633917] ring-2 ring-[#633917]/20" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="mt-4 pt-4 border-t border-[#E8DFD5] flex items-center justify-around text-[11px] text-[#6B5E57]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#633917]" />
                <span>Bảo hành khóa & hạt 12 tháng</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#633917]" />
                <span>Đóng gói hộp quà cao cấp</span>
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
                  {product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "")}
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

              {/* Variant Selector */}
              <div>
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-2">
                  Tùy chọn phiên bản: <span className="text-[#633917]">{selectedVariant}</span>
                </label>
                <div className="space-y-2">
                  {DEFAULT_VARIANTS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl border text-left font-medium transition flex items-center justify-between cursor-pointer ${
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

              {/* Note for Shop */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD5] space-y-2">
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#3D230D] uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4 text-[#633917]" />
                  <span>Ghi chú cho shop</span>
                </label>
                <textarea
                  rows={2}
                  maxLength={200}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Ghi chú cho shop (VD: màu sắc ưu tiên, đóng gói quà tặng, hẹn giờ nhận hàng...)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8DFD5] bg-white text-sm text-[#3D230D] focus:outline-none focus:ring-2 focus:ring-[#633917]/30 resize-none"
                />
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

            {/* Action Buttons & Shopee Chat */}
            <div className="mt-8 pt-6 border-t border-[#E8DFD5] space-y-3">
              <button
                type="button"
                onClick={() => {
                  openChatWithProduct({
                    id: product.id,
                    name: product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, ""),
                    price: product.price,
                    image: images[selectedImage] || product.primary_image,
                  });
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF7F2] border-2 border-[#BE185D]/30 hover:border-[#BE185D] text-[#BE185D] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <MessageSquare className="w-4 h-4 text-[#BE185D]" />
                <span>Chat ngay với Shop về sản phẩm này</span>
              </button>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="flex-1 py-3.5 px-4 rounded-xl border-2 border-[#633917] text-[#633917] hover:bg-[#633917]/5 font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Thêm vào giỏ</span>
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
    </div>
  );
}
