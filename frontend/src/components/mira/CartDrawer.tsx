"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/lib/api";
import { X, Trash2, ShoppingBag, ArrowRight, Sparkles, Truck } from "lucide-react";
import Link from "next/link";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 1000000;
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF7F2] shadow-2xl flex flex-col border-l border-[#E8DFD5]">
          {/* Header */}
          <div className="p-5 border-b border-[#EAE6E1] bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#5A3825]" />
              <h2 className="font-serif font-bold text-lg text-[#3D2B1F]">
                Giỏ hàng của bạn ({totalItems})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-[#FAF8F5] text-[#55473F] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#FAF8F5] px-5 py-3 border-b border-[#EAE6E1]">
            <div className="flex items-center justify-between text-xs text-[#55473F] mb-1.5 font-medium">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#5A3825]" />
                {remainingForFreeShip === 0
                  ? "🎉 Chúc mừng! Bạn được Miễn phí giao hàng"
                  : `Mua thêm ${formatVND(remainingForFreeShip)} để Freeship`}
              </span>
              <span className="font-bold text-[#5A3825]">{progressPercent}%</span>
            </div>
            <div className="w-full h-1 bg-[#EAE6E1] overflow-hidden">
              <div
                className="h-full bg-[#5A3825] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 bg-[#FAF8F5] border border-[#EAE6E1] flex items-center justify-center text-[#5A3825]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#3D2B1F]">
                    Giỏ hàng đang trống
                  </h3>
                  <p className="text-xs text-[#786C64] mt-1">
                    Hãy khám phá các mẫu túi xách da cao cấp của Thúy Shop nhé!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="px-8 py-2.5 bg-[#4A3324] text-white text-xs font-sans tracking-widest uppercase hover:bg-[#3D2B1F] transition cursor-pointer"
                >
                  Mua sắm ngay
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-4 border border-[#EAE6E1] flex gap-3.5 relative group"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain border border-[#EAE6E1] flex-shrink-0 bg-[#FAF8F5]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                    }}
                  />

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-xs font-bold text-[#3D2B1F] line-clamp-1 uppercase">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#A89F91] hover:text-red-600 transition p-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[11px] text-[#5A3825] mt-0.5">
                        Màu: {item.variant}
                      </p>

                      {/* Custom Engraved Text Tag */}
                      {item.customText && (
                        <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 border border-[#5A3825]/30 text-[#5A3825] text-[10px] font-semibold bg-[#FAF8F5]">
                          <Sparkles className="w-3 h-3" />
                          <span>Ghi chú: &ldquo;{item.customText}&rdquo;</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F4EFEA]">
                      <span className="text-xs font-bold text-[#5A3825]">
                        {formatVND(item.price)}
                      </span>

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-[#EAE6E1] bg-[#FAF8F5]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center text-xs font-bold text-[#55473F] hover:bg-[#EAE6E1] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#3D2B1F]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center text-xs font-bold text-[#55473F] hover:bg-[#EAE6E1] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Subtotal & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 bg-white border-t border-[#EAE6E1] space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#55473F] font-medium">Tạm tính:</span>
                <span className="font-serif font-bold text-lg text-[#5A3825]">
                  {formatVND(subtotal)}
                </span>
              </div>

              <p className="text-[11px] text-[#786C64]">
                * Phí vận chuyển và ưu đãi sẽ được tính chi tiết tại trang thanh toán.
              </p>

              <div className="flex flex-col gap-2">
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3 px-4 bg-[#4A3324] hover:bg-[#3D2B1F] text-white font-sans font-medium text-xs tracking-wider uppercase transition flex items-center justify-center gap-2 text-center"
                >
                  <span>Tiến hành đặt hàng</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2 text-center text-xs font-sans tracking-wider uppercase text-[#55473F] hover:text-[#4A3324] transition cursor-pointer"
                >
                  Tiếp tục chọn đồ
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
