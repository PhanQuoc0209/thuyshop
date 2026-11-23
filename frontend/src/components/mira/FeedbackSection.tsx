"use client";

import React from "react";
import { Star } from "lucide-react";

interface FeedbackItem {
  id: number;
  image: string;
  fallbackImage: string;
  customerName: string;
  location: string;
  productName: string;
  comment: string;
  rating: number;
}

const FEEDBACK_LIST: FeedbackItem[] = [
  {
    id: 1,
    image: "/images/products/tui-1.jpg",
    fallbackImage: "/images/products/tui-v3-1.jpg",
    customerName: "Mai Phương",
    location: "Hà Nội",
    productName: "Túi Hoa Hồng 3D Đính Ngọc",
    comment: "Túi xinh xuất sắc ngoài đời luôn ạ, ngọc đính cực kỳ chắc chắn, cầm đi tiệc cưới ai cũng khen sang chảnh!",
    rating: 5,
  },
  {
    id: 2,
    image: "/images/products/tui-2.jpg",
    fallbackImage: "/images/products/tui-v3-3.jpg",
    customerName: "Ngọc Trâm",
    location: "TP. Hồ Chí Minh",
    productName: "Túi Quả Trứng Mạ Vàng",
    comment: "Lớp mạ vàng tráng gương sáng bóng không tì vết, đóng gói hộp cứng kèm nơ rất chu đáo. 10/10 điểm!",
    rating: 5,
  },
  {
    id: 3,
    image: "/images/products/tui-23.jpg",
    fallbackImage: "/images/products/tui-v3-70.jpg",
    customerName: "Khánh Linh",
    location: "Đà Nẵng",
    productName: "Clutch Pha Lê Chim Công",
    comment: "Đá pha lê bắt sáng lấp lánh cực kỳ dưới đèn tiệc, phối với đầm dạ hội đen nổi bật nhất đêm hội luôn ạ.",
    rating: 5,
  },
  {
    id: 4,
    image: "/images/products/tui-28.jpg",
    fallbackImage: "/images/products/tui-v3-28.jpg",
    customerName: "Thu Hương",
    location: "Hải Phòng",
    productName: "Clutch Satin Vỏ Sò Xếp Ly",
    comment: "Chất lụa satin dày mịn, nếp xếp ly tỉ mỉ và khóa kim loại rất đầm tay. Mua tặng mẹ mẹ thích mê luôn.",
    rating: 5,
  },
  {
    id: 5,
    image: "/images/products/tui-29.jpg",
    fallbackImage: "/images/products/tui-v3-93.jpg",
    customerName: "Minh Anh",
    location: "Cần Thơ",
    productName: "Túi Da Nơ & Charm Ngọc",
    comment: "Da mềm đứng form chuẩn đét, charm bướm ngọc đung đưa dễ thương. Shop giao hỏa tốc đóng gói kỹ càng.",
    rating: 5,
  },
  {
    id: 6,
    image: "/images/products/tui-8.jpg",
    fallbackImage: "/images/products/tui-v3-25.jpg",
    customerName: "Thùy Dung",
    location: "Quảng Ninh",
    productName: "Túi Hộp Hoa Kim Loại",
    comment: "Khung kim loại mạ sắc sảo, hoa đính cầu kỳ nhìn sang như hàng hiệu tiền chục triệu. Rất đáng đồng tiền!",
    rating: 5,
  },
];

export default function FeedbackSection() {
  return (
    <section className="py-14 md:py-20 bg-[#FAF9F6] border-b border-[#EAE6E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title: Left-aligned clean title like Image 5 */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-[#3D2B1F] tracking-tight">
              Our feedbacks
            </h2>
            <p className="text-xs text-[#7A5B47] mt-1 font-sans">
              Hình ảnh & cảm nhận thực tế từ quý khách hàng sở hữu túi xách Thúy Shop
            </p>
          </div>
          <span className="text-xs font-semibold text-[#8E5B32]">
            ⭐ 4.9/5 trên 1.200+ đánh giá
          </span>
        </div>

        {/* Feedback Cards Row matching Image 5 & user request */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {FEEDBACK_LIST.map((item) => (
            <div
              key={item.id}
              className="bg-[#F5EFEB] border border-[#E5DFD6] flex flex-col justify-between p-3 relative group hover:shadow-md transition-all duration-300"
            >
              <div>
                {/* Card Header: Elegant cursive script "Feedback" like Image 5 */}
                <div className="w-full text-center py-1 sm:py-1.5">
                  <span className="font-serif italic text-base sm:text-lg text-[#7A5B47] tracking-wider block drop-shadow-2xs select-none">
                    Feedback
                  </span>
                </div>

                {/* Photo: Real Thuy Shop bag photo - NO rounded corners */}
                <div className="relative w-full aspect-square overflow-hidden bg-white border border-[#EAE4DC] flex items-center justify-center p-2">
                  <img
                    src={item.image}
                    alt={item.customerName}
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = item.fallbackImage;
                    }}
                  />
                </div>

                {/* Star rating & Customer feedback comment */}
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-center justify-center gap-0.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <p className="text-[11px] text-[#4A382D] leading-relaxed italic text-center line-clamp-3">
                    &ldquo;{item.comment}&rdquo;
                  </p>

                  <div className="pt-1 text-center border-t border-[#EAE4DC]">
                    <p className="text-[11px] font-bold text-[#3D2B1F]">
                      {item.customerName}
                    </p>
                    <p className="text-[10px] text-[#8E786B]">
                      {item.location} • <span className="text-[#5A3825] font-medium">{item.productName}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer: Cute outline ribbon bow icon centered at bottom like Image 5 */}
              <div className="pt-3 pb-0.5 flex items-center justify-center">
                <svg
                  className="w-6 h-5 text-[#8C6B56] transition-transform duration-300 group-hover:scale-110"
                  viewBox="0 0 28 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  {/* Left bow loop */}
                  <path d="M14 10C11 5 4 4 4 9C4 13 11 11 14 10Z" fill="#FBF8F5" stroke="currentColor" />
                  {/* Right bow loop */}
                  <path d="M14 10C17 5 24 4 24 9C24 13 17 11 14 10Z" fill="#FBF8F5" stroke="currentColor" />
                  {/* Center knot */}
                  <circle cx="14" cy="10" r="2.2" fill="#8C6B56" stroke="currentColor" />
                  {/* Left ribbon tail */}
                  <path d="M12.5 12L9 18" stroke="currentColor" strokeLinecap="round" />
                  {/* Right ribbon tail */}
                  <path d="M15.5 12L19 18" stroke="currentColor" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
