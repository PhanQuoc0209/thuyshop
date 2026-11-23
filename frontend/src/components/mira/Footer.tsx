"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Mail, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#FAF7F2] text-[#443B35] border-t border-[#E8DFD5]">
      {/* Category Quick Bar */}
      <div className="bg-[#EFE8DE] border-b border-[#E8DFD5] py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-wider text-[#633917]">
          <Link href="/products?category=tui-da-tweed" className="hover:underline">
            Tweed – Pouch
          </Link>
          <span className="text-[#D8CCC0]">•</span>
          <Link href="/products?category=tui-cop-da" className="hover:underline">
            Cốp Da Khắc Tên
          </Link>
          <span className="text-[#D8CCC0]">•</span>
          <Link href="/products?category=tui-long" className="hover:underline">
            Pouch Lông Thỏ
          </Link>
          <span className="text-[#D8CCC0]">•</span>
          <Link href="/products?category=khan-len" className="hover:underline">
            Khăn Len Thêu Tên
          </Link>
          <span className="text-[#D8CCC0]">•</span>
          <Link href="/products" className="hover:underline">
            Tất cả sản phẩm
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand & Registration */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-serif font-bold text-[#3D230D] tracking-widest">
                MIRA.EMB
              </span>
            </div>
            <p className="text-xs text-[#6B5E57] leading-relaxed">
              Thương hiệu quà tặng thủ công chuyên về cốp trang điểm, túi xách da và phụ kiện cá nhân hóa với công nghệ khắc laser và thêu vi tính tinh xảo.
            </p>
            <div className="text-xs text-[#786C64] space-y-1 pt-2">
              <p className="font-semibold text-[#3D230D]">HỘ KINH DOANH MIRA EMB</p>
              <p>Mã số GPKD: 038204007349</p>
              <p>Cấp ngày 10/12/2025 tại UBND P. Tương Mai</p>
              <p>Người đại diện: Nguyễn Đức An</p>
            </div>
          </div>

          {/* Col 2: Store Locations & Hotline */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-sm uppercase tracking-wider text-[#3D230D]">
              Cửa hàng & Liên hệ
            </h3>
            <div className="text-xs text-[#55473F] space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#633917] flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Storefront:</strong> Số 135 Lê Duẩn, Cửa Nam, Hoàn Kiếm, Hà Nội
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#633917] flex-shrink-0 mt-0.5" />
                <span>
                  <strong>ĐKKD:</strong> Số 35, ngõ 20, Trương Định, Tương Mai, Hà Nội
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#633917] flex-shrink-0" />
                <span>
                  Hotline:{" "}
                  <a href="tel:0916634896" className="font-bold text-[#633917] hover:underline">
                    091 6634896
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#633917] flex-shrink-0" />
                <span>contact@miraemb.com</span>
              </div>
            </div>
          </div>

          {/* Col 3: Policies & Guides */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-sm uppercase tracking-wider text-[#3D230D]">
              Hướng dẫn & Chính sách
            </h3>
            <ul className="text-xs space-y-2 text-[#55473F]">
              <li>
                <Link href="/tracking" className="hover:text-[#633917] transition">
                  • Tra cứu tình trạng đơn hàng
                </Link>
              </li>
              <li>
                <span className="hover:text-[#633917] transition cursor-pointer">
                  • Hướng dẫn thanh toán VNPAY / Chuyển khoản
                </span>
              </li>
              <li>
                <span className="hover:text-[#633917] transition cursor-pointer">
                  • Chính sách mua hàng & Cá nhân hóa
                </span>
              </li>
              <li>
                <span className="hover:text-[#633917] transition cursor-pointer">
                  • Chính sách đổi trả & Bảo hành khóa kéo
                </span>
              </li>
              <li>
                <span className="hover:text-[#633917] transition cursor-pointer">
                  • Chính sách giao hàng toàn quốc
                </span>
              </li>
              <li>
                <span className="hover:text-[#633917] transition cursor-pointer">
                  • Chính sách bảo mật thông tin khách hàng
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Follow Us & Trust Badge */}
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-sm uppercase tracking-wider text-[#3D230D]">
              Kết nối với Mira
            </h3>
            <p className="text-xs text-[#6B5E57]">
              Cập nhật mẫu thêu mới nhất và video hậu trường mỗi ngày trên mạng xã hội:
            </p>
            <div className="flex flex-col gap-2 text-xs font-medium text-[#633917]">
              <a
                href="https://instagram.com/mira.emb"
                target="_blank"
                rel="noreferrer"
                className="hover:underline flex items-center gap-2"
              >
                <span>📸 Instagram: @mira.emb</span>
              </a>
              <a
                href="https://threads.net/@mira.emb"
                target="_blank"
                rel="noreferrer"
                className="hover:underline flex items-center gap-2"
              >
                <span>🧵 Threads: @mira.emb</span>
              </a>
              <a
                href="https://tiktok.com/@mira.emb"
                target="_blank"
                rel="noreferrer"
                className="hover:underline flex items-center gap-2"
              >
                <span>🎵 TikTok: @mira.emb</span>
              </a>
            </div>

            {/* Ministry of Industry and Trade verified pill */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 text-emerald-800 text-[11px] font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Đã đăng ký thông báo Bộ Công Thương</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-[#E8DFD5] flex flex-col sm:flex-row items-center justify-between text-xs text-[#786C64] gap-4">
          <p>Copyright © 2025 Mira. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-[#BE185D] fill-current" /> for lovers of personalized gifts.
          </p>
        </div>
      </div>
    </footer>
  );
}
