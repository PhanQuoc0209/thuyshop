"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Scissors, Palette, Award } from "lucide-react";

export default function ShowcaseBanner() {
  return (
    <section className="py-16 md:py-24 bg-[#FAF7F2] border-b border-[#E8DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFE8DE] text-[#633917] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
            <span>Nghệ thuật thủ công</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
            Tinh hoa cá nhân hóa từ Mira ೀ
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#6B5E57] leading-relaxed">
            Mỗi chiếc cốp hay túi xách trao đến tay bạn đều trải qua quy trình thêu vi tính và khắc laser chuẩn xác, hoàn thiện tỉ mỉ bằng tình yêu thủ công.
          </p>
        </div>

        {/* Asymmetrical Grid Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Large Showcase Image */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/10] bg-[#EFE8DE] group">
              <img
                src="/images/mira/13-scaled.webp"
                alt="Quy trình may và thêu cốp da Mira"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/mira/prod-mira-ig4.png";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white max-w-md">
                  <span className="px-3 py-1 rounded-full bg-[#BE185D] text-white text-[11px] font-bold uppercase tracking-wider">
                    Handmade & Engraved
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mt-2">
                    Từng đường chỉ, từng nét chữ kể câu chuyện của riêng bạn
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Right 3 Highlight Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-[#E8DFD5] shadow-xs hover:shadow-md transition flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#633917]/10 text-[#633917] flex items-center justify-center flex-shrink-0">
                <Scissors className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#3D230D]">
                  Chỉ thêu nhập khẩu bóng mượt
                </h4>
                <p className="text-xs text-[#6B5E57] mt-1 leading-relaxed">
                  Sử dụng bảng chỉ thêu tơ tằm nhân tạo cao cấp không phai màu, không xù lông theo thời gian.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E8DFD5] shadow-xs hover:shadow-md transition flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#BE185D]/10 text-[#BE185D] flex items-center justify-center flex-shrink-0">
                <Palette className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#3D230D]">
                  Bảng màu thời thượng & Đa dạng chất liệu
                </h4>
                <p className="text-xs text-[#6B5E57] mt-1 leading-relaxed">
                  Từ da PU cao cấp chống thấm, vải Tweed cổ điển đến lông thỏ nhân tạo mềm mịn.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E8DFD5] shadow-xs hover:shadow-md transition flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#633917]/10 text-[#633917] flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#3D230D]">
                  Món quà ý nghĩa trọn vẹn
                </h4>
                <p className="text-xs text-[#6B5E57] mt-1 leading-relaxed">
                  Tặng kèm hộp quà thắt nơ lụa và thiệp viết tay theo lời chúc của bạn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
