"use client";

import React from "react";
import { Star, Heart } from "lucide-react";

interface FeedbackItem {
  id: number;
  name: string;
  location: string;
  product: string;
  comment: string;
  image: string;
  stars: number;
}

const FEEDBACKS: FeedbackItem[] = [
  {
    id: 1,
    name: "Thu Trang",
    location: "TP. Hồ Chí Minh",
    product: "Túi 1 – Clutch Đính Ngọc Trai",
    comment: "Nhận túi cầm trên tay choáng ngợp vì độ lấp lánh và tinh xảo của từng hạt ngọc. Đeo đi đám cưới bạn thân ai cũng hỏi mua ở đâu. Shop đóng hộp cực kỳ sang trọng!",
    image: "/images/products/tui-v3-1.jpg",
    stars: 5,
  },
  {
    id: 2,
    name: "Thùy Dương",
    location: "Hà Nội",
    product: "Túi 8 – Cốp Hoa Đá Mạ Vàng",
    comment: "Túi nặng tay, khung mạ vàng 18K sáng bóng không một vết xước. Từng viên đá pha lê lấp lánh như kim cương thật. Xứng đáng từng đồng tiền bát gạo!",
    image: "/images/products/tui-v3-25.jpg",
    stars: 5,
  },
  {
    id: 3,
    name: "Phương Thảo",
    location: "Đà Nẵng",
    product: "Túi 10 – Túi Ngọc Trai Xếp Tầng",
    comment: "Túi ngọc trai xếp tầng cực kỳ lộng lẫy và độc đáo. Quai xách đính ngọc quý phái, đựng vừa son phấn và điện thoại. Rất ưng ý!",
    image: "/images/products/tui-v3-29.jpg",
    stars: 5,
  },
  {
    id: 4,
    name: "Ngọc Mai",
    location: "Hải Phòng",
    product: "Túi 13 – Da Thêu Hoa Sen",
    comment: "Họa tiết hoa sen thêu thủ công sắc sảo đến từng đường kim mũi chỉ. Chất da thật sờ mịn mướt, form cứng cáp mang đi làm hay đi tiệc đều sang.",
    image: "/images/products/tui-v3-38.jpg",
    stars: 5,
  },
];

export default function FeedbackSection() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E8DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-on-scroll text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#BE185D]/10 text-[#BE185D] text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Đánh giá từ khách hàng</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
            Our feedbacks ೀ
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6B5E57]">
            Trải nghiệm thực tế từ các quý cô đã lựa chọn túi xách và cốp dạ hội của Thúy Shop.
          </p>
        </div>

        {/* Feedback Cards Grid */}
        <div className="reveal-on-scroll reveal-delay-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEEDBACKS.map((fb) => (
            <div
              key={fb.id}
              className="bg-[#FAF7F2] rounded-3xl border border-[#E8DFD5] p-5 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
            >
              <div>
                {/* Photo - object-contain with gentle bg so no bag is cut */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-white mb-4 border border-[#E8DFD5] p-3 flex items-center justify-center">
                  <img
                    src={fb.image}
                    alt={fb.name}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 bg-[#633917] text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                    Ảnh thật
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-500 mb-2">
                  {[...Array(fb.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-xs text-[#443B35] leading-relaxed italic line-clamp-4">
                  &ldquo;{fb.comment}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="mt-4 pt-3 border-t border-[#E8DFD5] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#3D230D]">{fb.name}</h4>
                  <span className="text-[10px] text-[#8E5B32]">{fb.location}</span>
                </div>
                <span className="text-[10px] font-semibold text-[#633917] bg-white px-2 py-0.5 rounded-md border border-[#E8DFD5]">
                  {fb.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
