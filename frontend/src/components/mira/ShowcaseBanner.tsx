"use client";

import React from "react";
import { Sparkles, Gem, ShieldCheck, Award } from "lucide-react";

export default function ShowcaseBanner() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#E8DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE8DE] text-[#633917] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
            <span>Nghệ thuật chế tác kim hoàn & da thủ công</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
            Đẳng cấp sang trọng trong từng chi tiết ೀ
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5E57] leading-relaxed">
            Mỗi chiếc túi và cốp dạ hội được khảm từng viên pha lê, kết từng chuỗi ngọc trai và hoàn thiện tỉ mỉ để tôn vinh vẻ đẹp quý phái của bạn.
          </p>
        </div>

        {/* Asymmetrical Grid Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Large Showcase Image */}
          <div className="reveal-on-scroll reveal-delay-1 lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/11] bg-white p-4 flex items-center justify-center group">
              <img
                src="/images/products/tui-v3-67.jpg"
                alt="Túi 22 Cốp ngọc trai vòm sóng bạc pha lê"
                className="w-full h-full object-contain drop-shadow-md transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                }}
              />
              <div className="absolute inset-x-4 bottom-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-2xl flex items-end p-6">
                <div className="text-white max-w-md">
                  <span className="px-3 py-1 rounded-full bg-[#BE185D] text-white text-[11px] font-bold uppercase tracking-wider">
                    Kiệt tác thủ công 18.100.000₫
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mt-2">
                    Túi 22 – Cốp Ngọc Trai Vòm Sóng Bạc Pha Lê
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3 Highlight Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-[#E8DFD5] shadow-xs hover:shadow-md transition flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#633917]/10 text-[#633917] flex items-center justify-center flex-shrink-0">
                <Gem className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#3D230D]">
                  Pha lê Zirconia & Ngọc trai chọn lọc
                </h4>
                <p className="text-xs text-[#6B5E57] mt-1 leading-relaxed">
                  Đính kết hàng trăm viên đá pha lê cao cấp đa giác cắt sắc sảo, phản xạ ánh sáng rực rỡ dưới ánh đèn tiệc.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E8DFD5] shadow-xs hover:shadow-md transition flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#BE185D]/10 text-[#BE185D] flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#3D230D]">
                  Khung mạ kim loại bền bỉ
                </h4>
                <p className="text-xs text-[#6B5E57] mt-1 leading-relaxed">
                  Công nghệ mạ điện chân không 3 lớp chống phai màu, chống xước, khóa cài bi chắc chắn và sang trọng.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E8DFD5] shadow-xs hover:shadow-md transition flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#633917]/10 text-[#633917] flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#3D230D]">
                  Đóng gói trọn vẹn sự tinh tế
                </h4>
                <p className="text-xs text-[#6B5E57] mt-1 leading-relaxed">
                  Mỗi đơn hàng được bọc túi chống sốc chuyên dụng, đặt trong hộp nắp nam châm thắt nơ và thiệp cá nhân hóa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
