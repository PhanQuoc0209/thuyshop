"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { fetchProductById, Product, formatVND } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useChat } from "@/context/ChatContext";
import Link from "next/link";
import {
  Sparkles,
  ShoppingBag,
  ArrowLeft,
  Check,
  ShieldCheck,
  Truck,
  Heart,
  Share2,
  MessageSquare,
} from "lucide-react";

const DEFAULT_VARIANTS = ["Nâu Tây Classic", "Trắng Kem", "Hồng Nude Pastel", "Đen Huyền Bí"];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();
  const { openChatWithProduct } = useChat();

  const id = params?.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(DEFAULT_VARIANTS[0]);
  const [customText, setCustomText] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    async function load() {
      if (!id) return;
      setLoading(true);
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-pulse">
        <div className="h-8 w-48 bg-[#EFE8DE] rounded-full mx-auto mb-6" />
        <div className="h-96 max-w-4xl bg-[#EFE8DE] rounded-3xl mx-auto" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif font-bold text-2xl text-[#3D230D]">
          Không tìm thấy sản phẩm
        </h2>
        <p className="mt-2 text-sm text-[#6B5E57]">
          Sản phẩm có thể đã ngừng kinh doanh hoặc đường dẫn không chính xác.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#633917] text-white text-xs font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Về danh mục sản phẩm</span>
        </Link>
      </div>
    );
  }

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

    if (directCheckout) {
      router.push("/checkout");
    } else {
      setIsCartOpen(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-xs text-[#8E5B32]">
        <Link href="/" className="hover:underline">
          Trang chủ
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:underline">
          Sản phẩm
        </Link>
        <span>/</span>
        <span className="text-[#3D230D] font-semibold truncate max-w-xs">
          {product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "")}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-square overflow-hidden bg-[#FAF7F2] border border-[#EAE6E1] p-4 flex items-center justify-center">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
              }}
            />
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-20 h-20 overflow-hidden border-2 flex-shrink-0 transition cursor-pointer ${
                    selectedImage === idx
                      ? "border-[#4A3324]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Purchase Controls */}
        <div className="lg:col-span-5 bg-white border border-[#EAE6E1] p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5A3825]">
                {product.category} • {product.collection || "Signature Series"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3D2B1F] mt-1">
                {product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "")}
              </h1>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-[#5A3825]">
                  {formatVND(product.price)}
                </span>
                {product.regular_price > product.price && (
                  <span className="text-sm text-[#A89F91] line-through">
                    {formatVND(product.regular_price)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#55473F] leading-relaxed">
              {product.description || product.short_description}
            </p>

            {/* Variant */}
            <div>
              <label className="block text-xs font-bold text-[#3D2B1F] uppercase tracking-wider mb-2">
                Màu sắc / Phiên bản: <span className="text-[#5A3825]">{selectedVariant}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {DEFAULT_VARIANTS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`px-3 py-2 text-xs border text-left font-medium transition flex items-center justify-between cursor-pointer ${
                      selectedVariant === v
                        ? "border-[#4A3324] bg-[#FAF8F5] text-[#4A3324] font-semibold"
                        : "border-[#EAE6E1] text-[#55473F] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span>{v}</span>
                    {selectedVariant === v && <Check className="w-3.5 h-3.5 text-[#4A3324]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Note for shop */}
            <div className="p-4 bg-[#FAF8F5] border border-[#EAE6E1] space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-[#3D2B1F] uppercase tracking-wider">
                <MessageSquare className="w-4 h-4 text-[#5A3825]" />
                <span>Ghi chú cho shop</span>
              </label>
              <textarea
                rows={2}
                maxLength={200}
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Ghi chú cho shop (VD: màu sắc ưu tiên, đóng gói quà tặng, hẹn giờ nhận hàng...)"
                className="w-full px-3.5 py-2.5 border border-[#EAE6E1] bg-white text-sm text-[#3D2B1F] focus:outline-none focus:border-[#4A3324] resize-none"
              />
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-[#3D2B1F] uppercase tracking-wider">
                Số lượng:
              </span>
              <div className="flex items-center border border-[#EAE6E1] bg-[#FAF8F5]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-sm font-bold text-[#55473F] hover:bg-[#EAE6E1] cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center text-sm font-bold text-[#3D2B1F]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-sm font-bold text-[#55473F] hover:bg-[#EAE6E1] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons & Shopee Chat */}
          <div className="mt-8 pt-6 border-t border-[#EAE6E1] space-y-3">
            <button
              type="button"
              onClick={() => {
                openChatWithProduct({
                  id: product.id,
                  name: product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, ""),
                  price: product.price,
                  image: images[selectedImage] || product.primary_image,
                });
              }}
              className="w-full py-2.5 px-4 bg-white hover:bg-[#FAF8F5] border border-[#5A3825] text-[#5A3825] font-sans font-medium text-xs tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#5A3825]" />
              <span>Chat ngay với Shop về sản phẩm này</span>
            </button>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                className="flex-1 py-3 px-4 border border-[#4A3324] text-[#4A3324] hover:bg-[#4A3324] hover:text-white font-sans font-medium text-xs tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Thêm vào giỏ</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddToCart(true)}
                className="flex-1 py-3 px-4 bg-[#4A3324] hover:bg-[#3D2B1F] text-white font-sans font-medium text-xs tracking-wider uppercase transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Mua ngay</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
