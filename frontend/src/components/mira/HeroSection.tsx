"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Package } from "lucide-react";

export default function HeroSection() {
  const scrollToProducts = () => {
    const el = document.getElementById("to-product");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] border-b border-[#E8DFD5]">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#8E5B32]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#BE185D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="anim-fade-up inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DE] text-[#633917] text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-[#BE185D]" />
              <span>Luxury Evening Clutch & Handbag Collection</span>
            </div>

            <h1 className="anim-fade-up anim-delay-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#3D230D] leading-[1.15]">
              THÚY SHOP <br />
              <span className="text-[#633917] font-normal italic font-serif">
                Túi Dạ Tiệc, Cốp Ngọc Trai & Hoa Đá Hoàng Gia ೀ
              </span>
            </h1>

            <p className="anim-fade-up anim-delay-2 text-base sm:text-lg text-[#55473F] leading-relaxed max-w-xl">
              Bộ sưu tập túi xách dạ hội thủ công cao cấp đính ngọc trai, pha lê lộng lẫy và cốp trứng mạ vàng tráng gương sang trọng cho các sự kiện thượng lưu.
            </p>

            {/* CTAs */}
            <div className="anim-fade-up anim-delay-3 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToProducts}
                className="px-7 py-3.5 rounded-full bg-[#633917] hover:bg-[#502A0B] text-white font-medium text-sm tracking-wide shadow-md hover:shadow-lg transition flex items-center gap-2 group cursor-pointer"
              >
                <span>XEM BỘ SƯU TẬP TÚI</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/products"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-[#EFE8DE] border border-[#E8DFD5] text-[#3D230D] font-medium text-sm transition"
              >
                Tất cả 29 mẫu túi cao cấp
              </Link>
            </div>

            {/* Key Value Props */}
            <div className="anim-fade-up anim-delay-4 grid grid-cols-3 gap-4 pt-6 border-t border-[#E8DFD5]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#633917] flex-shrink-0" />
                <span className="text-xs text-[#55473F] font-medium">Đính đá pha lê & ngọc trai 100%</span>
              </div>
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="w-5 h-5 text-[#BE185D] flex-shrink-0" />
                <span className="text-xs text-[#55473F] font-medium">Chế tác thủ công tinh xảo</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Package className="w-5 h-5 text-[#633917] flex-shrink-0" />
                <span className="text-xs text-[#55473F] font-medium">Hộp quà & thiệp chúc sang trọng</span>
              </div>
            </div>
          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5 relative anim-fade-up anim-delay-2">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Lifestyle Photo Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-square bg-[#FAF7F2] p-4 flex items-center justify-center">
                <img
                  src="/images/products/tui-v3-25.jpg"
                  alt="Túi 8 Cốp dạ hội hoa đá pha lê mạ vàng"
                  className="w-full h-full object-contain drop-shadow-md transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                  }}
                />

                {/* Floating Tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#E8DFD5] shadow-lg flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#8E5B32] uppercase tracking-wider">
                      Tuyệt Phẩm Dạ Hội
                    </p>
                    <p className="text-sm font-bold text-[#3D230D]">
                      Túi 8 – Cốp Hoa Đá Mạ Vàng
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#633917] px-3 py-1 bg-[#633917]/10 rounded-full">
                    12.400.000₫
                  </span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-3 -right-3 bg-[#633917] text-white p-3 rounded-full shadow-lg border-2 border-white flex flex-col items-center justify-center w-20 h-20 text-center">
                <span className="text-[10px] uppercase font-bold tracking-tighter">Bản Giới Hạn</span>
                <span className="text-xs font-serif font-black">Luxury</span>
                <span className="text-[9px]">Gala</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
