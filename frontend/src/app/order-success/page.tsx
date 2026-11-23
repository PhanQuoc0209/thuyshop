"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Package, Sparkles, ArrowRight, Home, Search, QrCode } from "lucide-react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderCode = searchParams.get("code") || "THUY-xxxxxx";

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-3xl border border-[#E8DFD5] p-8 sm:p-12 shadow-sm">
        {/* Animated Check */}
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-emerald-200">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-[#8E5B32]">
          Đặt hàng thành công ೀ
        </span>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3D230D] mt-2">
          Cảm ơn bạn đã tin chọn Thúy Shop!
        </h1>

        <p className="mt-3 text-sm text-[#55473F] leading-relaxed">
          Đơn hàng của bạn đã được ghi nhận vào hệ thống. Chuyên viên chăm sóc khách hàng của Thúy Shop sẽ liên hệ xác nhận và tiến hành chuẩn bị đơn hàng trong thời gian sớm nhất.
        </p>

        {/* Order Code Card */}
        <div className="my-8 p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD5] inline-block text-left w-full max-w-md">
          <div className="flex items-center justify-between text-xs text-[#786C64] pb-2 border-b border-[#E8DFD5]">
            <span>Mã đơn hàng:</span>
            <span className="font-mono font-bold text-sm text-[#633917]">{orderCode}</span>
          </div>

          <div className="pt-3 text-xs text-[#55473F] space-y-1.5">
            <p className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
              <span>Thời gian hoàn thiện thêu/khắc: 1 - 2 ngày làm việc</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5 text-[#633917]" />
              <span>Giao hàng: 2 - 4 ngày toàn quốc</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={`/tracking?query=${encodeURIComponent(orderCode)}`}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#633917] hover:bg-[#502A0B] text-white font-bold text-xs uppercase tracking-wider shadow-md transition flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>Theo dõi tiến độ đơn hàng</span>
          </Link>

          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE8DE] border border-[#E8DFD5] text-[#3D230D] font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Về trang chủ</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Đang tải thông tin đơn hàng...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
