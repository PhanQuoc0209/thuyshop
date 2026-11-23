"use client";

import React from "react";

export default function HeroSection() {
  const scrollToCatalog = () => {
    const el = document.getElementById("catalog") || document.getElementById("to-product");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full bg-white border-b border-[#EAE6E1] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px] md:min-h-[620px] lg:min-h-[700px] items-stretch">
        {/* Left Side: High-fashion Lifestyle Photo (Image 2) - Sharp crisp edges, NO rounded corners */}
        <div className="lg:col-span-7 relative w-full h-[400px] sm:h-[500px] lg:h-auto overflow-hidden bg-[#FAF7F2]">
          <img
            src="/images/products/tui-23.jpg"
            alt="Thúy Shop - Túi Xách Cao Cấp"
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/products/tui-v3-70.jpg";
            }}
          />

          {/* Top-left subtle logo watermark */}
          <div className="absolute top-6 left-6 z-10">
            <span className="font-serif text-sm tracking-widest text-[#4A3324] font-medium drop-shadow-xs">
              Thúy Shop ೀ
            </span>
          </div>

          {/* Top-right cursive watermark script like Image 2 */}
          <div className="absolute top-6 right-6 z-10">
            <span className="font-serif italic text-lg sm:text-2xl text-[#5A3825] drop-shadow-xs">
              Pretty Privilege
            </span>
          </div>
        </div>

        {/* Right Side: Clean Ivory Canvas with centered pill button (Image 2) */}
        <div className="lg:col-span-5 relative flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-[#FCFBF9]">
          {/* Subtle decorative floral rose watermark in background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#E8C5C8_1px,transparent_1px)] [background-size:20px_20px]" />

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Pill-shaped outlined button "XEM NGAY" as in Image 2 */}
            <button
              type="button"
              onClick={scrollToCatalog}
              className="px-12 py-3.5 rounded-full border border-[#4A3324] text-[#4A3324] bg-white hover:bg-[#4A3324] hover:text-white transition-all duration-300 font-sans text-xs sm:text-sm tracking-[0.2em] uppercase font-medium shadow-xs cursor-pointer active:scale-95"
            >
              XEM NGAY
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
