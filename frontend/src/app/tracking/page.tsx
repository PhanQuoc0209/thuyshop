"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { trackOrder, Order, formatVND } from "@/lib/api";
import { Search, Package, Clock, CheckCircle2, Truck, Sparkles, AlertCircle, Loader2 } from "lucide-react";

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || "";

  const [query, setQuery] = useState(initialQuery);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setErrorMsg("");
    setSearched(true);

    try {
      const data = await trackOrder(query.trim());
      setOrders(data);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Không tìm thấy đơn hàng.");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery) {
      handleSearch();
    }
  }, [initialQuery]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return { label: "Chờ xác nhận", color: "bg-amber-50 text-amber-800 border-amber-200", icon: Clock };
      case "embroidery_in_progress":
        return { label: "Đang chế tác / Khắc tên", color: "bg-purple-50 text-purple-800 border-purple-200", icon: Sparkles };
      case "shipping":
        return { label: "Đang vận chuyển", color: "bg-blue-50 text-blue-800 border-blue-200", icon: Truck };
      case "completed":
        return { label: "Đã hoàn thành", color: "bg-emerald-50 text-emerald-800 border-emerald-200", icon: CheckCircle2 };
      case "cancelled":
        return { label: "Đã hủy", color: "bg-red-50 text-red-800 border-red-200", icon: AlertCircle };
      default:
        return { label: status, color: "bg-gray-50 text-gray-800 border-gray-200", icon: Package };
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8E5B32] mb-1 block">
          Tra cứu đơn hàng
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D230D]">
          Theo dõi tiến độ đơn hàng ೀ
        </h1>
        <p className="mt-2 text-sm text-[#6B5E57]">
          Nhập mã đơn hàng (VD: <span className="font-mono text-[#633917]">THUY-882910</span>) hoặc Số điện thoại đặt hàng của bạn.
        </p>

        {/* Search input form */}
        <form onSubmit={handleSearch} className="mt-8 flex gap-2 max-w-md mx-auto">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8E5B32] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Nhập mã đơn hoặc số điện thoại..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E8DFD5] bg-white text-sm text-[#3D230D] focus:outline-none focus:ring-2 focus:ring-[#633917]/20 shadow-xs"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-xl bg-[#633917] hover:bg-[#502A0B] text-white font-bold text-xs uppercase tracking-wider shadow-sm transition flex items-center justify-center cursor-pointer disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Tra cứu"}
          </button>
        </form>
      </div>

      {errorMsg && (
        <div className="max-w-md mx-auto p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Results */}
      {orders.length > 0 && (
        <div className="space-y-6 mt-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#8E5B32]">
            Tìm thấy {orders.length} đơn hàng
          </h2>

          {orders.map((ord) => {
            const statusInfo = getStatusBadge(ord.order_status);
            const StatusIcon = statusInfo.icon;

            return (
              <div
                key={ord.order_code}
                className="bg-white rounded-3xl border border-[#E8DFD5] p-6 sm:p-8 shadow-sm space-y-6"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E8DFD5]">
                  <div>
                    <span className="text-[11px] font-semibold text-[#8E5B32] uppercase">
                      Mã đơn hàng:
                    </span>
                    <h3 className="font-mono font-bold text-lg text-[#633917]">
                      {ord.order_code}
                    </h3>
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${statusInfo.color}`}
                  >
                    <StatusIcon className="w-3.5 h-3.5" />
                    <span>{statusInfo.label}</span>
                  </div>
                </div>

                {/* Customer and Shipping Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#55473F] bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD5]">
                  <div>
                    <p className="font-semibold text-[#3D230D]">Người nhận:</p>
                    <p>{ord.customer_name} - {ord.customer_phone}</p>
                    {ord.customer_email && <p>{ord.customer_email}</p>}
                  </div>
                  <div>
                    <p className="font-semibold text-[#3D230D]">Địa chỉ giao hàng:</p>
                    <p>{ord.shipping_address}, {ord.city}</p>
                    <p className="text-[11px] text-[#8E5B32] mt-0.5">
                      Phương thức: {ord.payment_method?.toUpperCase()} • Thanh toán: {ord.payment_status === "paid" ? "Đã thanh toán" : "Chưa thanh toán"}
                    </p>
                  </div>
                </div>

                {/* Custom Embroidery Requirement Tag */}
                {ord.custom_embroidery_note && (
                  <div className="p-3.5 rounded-xl bg-[#FDF2F4] border border-[#BE185D]/20 text-xs">
                    <span className="font-bold text-[#BE185D] flex items-center gap-1 mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Yêu cầu khắc tên & Quà tặng:
                    </span>
                    <p className="text-[#3D230D] italic">&ldquo;{ord.custom_embroidery_note}&rdquo;</p>
                  </div>
                )}

                {/* Ordered Items */}
                {ord.items && ord.items.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-bold text-[#3D230D] uppercase tracking-wider">
                      Sản phẩm trong đơn:
                    </h4>
                    <div className="divide-y divide-[#F4EFEA]">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="py-2.5 first:pt-0 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3">
                            {it.imageUrl && (
                              <img
                                src={it.imageUrl}
                                alt={it.productName}
                                className="w-12 h-12 rounded-lg object-cover border border-[#E8DFD5]"
                              />
                            )}
                            <div>
                              <p className="font-bold text-[#3D230D]">{it.productName}</p>
                              <p className="text-[11px] text-[#8E5B32]">
                                {it.variant} • Số lượng: {it.quantity}
                              </p>
                              {it.customText && (
                                <p className="text-[10px] text-[#BE185D] font-medium">
                                  Khắc: &ldquo;{it.customText}&rdquo;
                                </p>
                              )}
                            </div>
                          </div>
                          <span className="font-bold text-[#633917]">
                            {formatVND(it.unitPrice * it.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Total */}
                <div className="pt-4 border-t border-[#E8DFD5] flex items-center justify-between">
                  <span className="text-xs text-[#786C64]">
                    Ngày đặt: {ord.created_at ? new Date(ord.created_at).toLocaleString("vi-VN") : "Hôm nay"}
                  </span>
                  <div className="text-right">
                    <span className="text-xs text-[#55473F] mr-2">Tổng tiền:</span>
                    <span className="font-serif font-bold text-lg text-[#633917]">
                      {formatVND(ord.total_amount)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center">Đang tải trang tra cứu...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
