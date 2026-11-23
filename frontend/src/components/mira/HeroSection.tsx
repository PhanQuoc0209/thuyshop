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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFE8DE] text-[#633917] text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-4 h-4 text-[#BE185D]" />
              <span>Personalized Handbag & Vanity Giftshop</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#3D230D] leading-[1.15]">
              MIRA.EMB <br />
              <span className="text-[#633917] font-normal italic font-serif">
                Túi Makeup & Cốp Da Thêu Tên ೀ
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#55473F] leading-relaxed max-w-xl">
              Nâng tầm món quà của bạn với dịch vụ khắc tên laser và thêu chữ thủ công tinh xảo trên cốp da cao cấp, túi dạ tweed và phụ kiện cá nhân hóa.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToProducts}
                className="px-7 py-3.5 rounded-full bg-[#633917] hover:bg-[#502A0B] text-white font-medium text-sm tracking-wide shadow-md hover:shadow-lg transition flex items-center gap-2 group cursor-pointer"
              >
                <span>BẮT ĐẦU THIẾT KẾ</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/products"
                className="px-6 py-3.5 rounded-full bg-white hover:bg-[#EFE8DE] border border-[#E8DFD5] text-[#3D230D] font-medium text-sm transition"
              >
                Khám phá bộ sưu tập
              </Link>
            </div>

            {/* Key Value Props */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E8DFD5]">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#633917] flex-shrink-0" />
                <span className="text-xs text-[#55473F] font-medium">Chất liệu da & dạ cao cấp</span>
              </div>
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="w-5 h-5 text-[#BE185D] flex-shrink-0" />
                <span className="text-xs text-[#55473F] font-medium">Thêu & khắc tên theo yêu cầu</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Package className="w-5 h-5 text-[#633917] flex-shrink-0" />
                <span className="text-xs text-[#55473F] font-medium">Hộp quà & nơ sang trọng</span>
              </div>
            </div>
          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Lifestyle Photo Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] bg-[#EFE8DE]">
                <img
                  src="/images/mira/1-scaled.webp"
                  alt="Mira Vanity Case Showcase"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    // Fallback to prod-mira-ig1
                    (e.target as HTMLImageElement).src = "/images/mira/prod-mira-ig1.png";
                  }}
                />

                {/* Floating Tag */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3.5 rounded-xl border border-[#E8DFD5] shadow-lg flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-semibold text-[#8E5B32] uppercase tracking-wider">
                      Signature Collection
                    </p>
                    <p className="text-sm font-bold text-[#3D230D]">
                      Leather Vanity Case size M
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#BE185D] px-2.5 py-1 bg-[#BE185D]/10 rounded-full">
                    680.000₫
                  </span>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-[#633917] text-white p-3 rounded-full shadow-lg border-2 border-white flex flex-col items-center justify-center w-20 h-20 text-center animate-bounce duration-1000">
                <span className="text-[10px] uppercase font-bold tracking-tighter">Cá nhân</span>
                <span className="text-xs font-serif font-black">Khắc tên</span>
                <span className="text-[9px]">1:1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
