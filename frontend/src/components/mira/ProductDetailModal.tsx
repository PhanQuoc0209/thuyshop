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

  // Sync state whenever selected product changes
  React.useEffect(() => {
    if (product) {
      const vars = product.variants && product.variants.length > 0 ? product.variants : DEFAULT_VARIANTS;
      setSelectedVariant(vars[0]);
      setSelectedImage(0);
      setQuantity(1);
      setCustomText("");
    }
  }, [product]);

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.primary_image];
  const activeVariants = product.variants && product.variants.length > 0 ? product.variants : DEFAULT_VARIANTS;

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
      <div className="relative bg-white max-w-4xl w-full shadow-2xl overflow-hidden z-10 border border-[#EAE6E1] my-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white hover:bg-[#FAF7F2] text-[#3D2B1F] border border-[#EAE6E1] flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          {/* Left Media Column - NO rounded corners */}
          <div className="md:col-span-6 p-6 bg-[#FAF8F5] flex flex-col justify-between border-r border-[#EAE6E1]">
            {/* Main Image - sharp rectangular */}
            <div className="relative aspect-square bg-white border border-[#EAE6E1] p-3 flex items-center justify-center">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-contain drop-shadow-2xs"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                }}
              />
            </div>

            {/* Gallery Thumbnails */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-14 h-14 border-2 flex-shrink-0 transition cursor-pointer p-1 bg-white ${
                      selectedImage === idx ? "border-[#4A3324]" : "border-[#EAE6E1] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="thumb" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="mt-4 pt-4 border-t border-[#EAE6E1] flex items-center justify-around text-[11px] text-[#6B5E57]">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#5A3825]" />
                <span>Bảo hành khóa & hạt 12 tháng</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#5A3825]" />
                <span>Đóng gói hộp quà cao cấp</span>
              </div>
            </div>
          </div>

          {/* Right Product Details & Customization Options */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8E5B32]">
                  {product.category}
                </span>
                <h2 className="text-lg sm:text-xl font-serif font-bold text-[#3D2B1F] mt-1">
                  {product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "")}
                </h2>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="text-xl font-bold text-[#5A3825]">
                    {formatVND(product.price)}
                  </span>
                  {product.regular_price > product.price && (
                    <span className="text-xs text-[#A89F91] line-through">
                      {formatVND(product.regular_price)}
                    </span>
                  )}
                </div>
              </div>

              {/* Variant Selector */}
              <div>
                <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-2">
                  Tùy chọn phiên bản / Màu sắc: <span className="text-[#5A3825]">{selectedVariant}</span>
                </label>
                <div className="space-y-1.5">
                  {activeVariants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`w-full px-3 py-2 text-xs border text-left font-medium transition flex items-center justify-between cursor-pointer ${
                        selectedVariant === v
                          ? "border-[#4A3324] bg-[#4A3324]/5 text-[#4A3324] font-semibold"
                          : "border-[#EAE6E1] text-[#55473F] hover:bg-[#FAF7F2]"
                      }`}
                    >
                      <span>{v}</span>
                      {selectedVariant === v && <Check className="w-3.5 h-3.5 text-[#4A3324]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Note for Shop */}
              <div className="p-3.5 bg-[#FAF8F5] border border-[#EAE6E1] space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#3D2B1F] uppercase tracking-wider">
                  <MessageSquare className="w-3.5 h-3.5 text-[#5A3825]" />
                  <span>Ghi chú cho shop</span>
                </label>
                <textarea
                  rows={2}
                  maxLength={200}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Ghi chú cho shop (VD: màu sắc ưu tiên, đóng gói quà tặng, hẹn giờ nhận hàng...)"
                  className="w-full px-3 py-2 border border-[#EAE6E1] bg-white text-xs text-[#3D2B1F] focus:outline-none focus:border-[#4A3324] resize-none"
                />
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-[#3D2B1F] uppercase tracking-wider">
                  Số lượng:
                </span>
                <div className="flex items-center border border-[#EAE6E1] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 flex items-center justify-center text-sm font-bold text-[#55473F] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-9 text-center text-xs font-bold text-[#3D2B1F]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 flex items-center justify-center text-sm font-bold text-[#55473F] hover:bg-[#FAF7F2] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons & Shopee Chat */}
            <div className="mt-6 pt-5 border-t border-[#EAE6E1] space-y-2.5">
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
                className="w-full py-2.5 px-4 bg-white hover:bg-[#FAF7F2] border border-[#8C6B56] text-[#8C6B56] font-medium text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#8C6B56]" />
                <span>Chat ngay với Shop về sản phẩm này</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="py-3 px-3 border border-[#4A3324] text-[#4A3324] hover:bg-[#FAF7F2] font-semibold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Thêm giỏ</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAddToCart(true)}
                  className="py-3 px-3 bg-[#4A3324] hover:bg-[#342419] text-white font-semibold text-xs uppercase tracking-wider transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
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
