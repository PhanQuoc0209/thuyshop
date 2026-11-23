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
    product: "Leather Vanity Case size M",
    comment: "Cốp da nhận về đẹp xuất sắc, chất da dày dặn mịn màng mà không hề có mùi keo. Chữ khắc tên sắc nét, font Citadel Script cưng xỉu luôn ạ! Đóng gói hộp nơ chỉn chu như hàng hiệu.",
    image: "/images/mira/gallery-11.png",
    stars: 5,
  },
  {
    id: 2,
    name: "Khánh Linh",
    location: "Hà Nội",
    product: "Bowtie Fluffy Pouch",
    comment: "Túi lông nơ xinh dã man, mềm mịn sờ thích mê. Mình đặt thêu tên bạn thân làm quà sinh nhật, bạn ấy mở quà khen nức nở. Shop tư vấn siêu nhiệt tình và làm nhanh hơn dự kiến nữa.",
    image: "/images/mira/gallery-10.png",
    stars: 5,
  },
  {
    id: 3,
    name: "Phương Thảo",
    location: "Đà Nẵng",
    product: "Túi dạ Tweed – Pouch",
    comment: "Dạ tweed dệt ánh kim tuyến lấp lánh sang chảnh lắm. Đường kim mũi chỉ đều tăm tắp, khóa kéo trơn tru. Thêu tên ở góc tinh tế cực kỳ. Sẽ ủng hộ shop nhiều nhiều!",
    image: "/images/mira/gallery-18.png",
    stars: 5,
  },
  {
    id: 4,
    name: "Ngọc Anh",
    location: "Hải Phòng",
    product: "Leather Vanity Case size Large",
    comment: "Cốp 2 tầng siêu to đựng được cả bàn trang điểm của mình mang đi du lịch. Khắc tên laser rất sắc sảo, gương soi sáng rõ. Rất đáng đồng tiền bát gạo!",
    image: "/images/mira/gallery-20.png",
    stars: 5,
  },
];

export default function FeedbackSection() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-[#E8DFD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#BE185D]/10 text-[#BE185D] text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Đánh giá từ khách hàng</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
            Our feedbacks ೀ
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#6B5E57]">
            Hơn 10.000+ chiếc cốp và túi xách đã được Mira thêu khắc và gửi gắm yêu thương khắp cả nước.
          </p>
        </div>

        {/* Feedback Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEEDBACKS.map((fb) => (
            <div
              key={fb.id}
              className="bg-[#FAF7F2] rounded-2xl border border-[#E8DFD5] p-5 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
            >
              <div>
                {/* Photo */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-white mb-4 border border-[#E8DFD5]">
                  <img
                    src={fb.image}
                    alt={fb.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/mira/prod-mira-ig1.png";
                    }}
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded-full text-[10px] font-bold text-[#633917]">
                    Ảnh thật 100%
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
                <span className="text-[10px] font-medium text-[#786C64] bg-white px-2 py-0.5 rounded-md border border-[#E8DFD5]">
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
