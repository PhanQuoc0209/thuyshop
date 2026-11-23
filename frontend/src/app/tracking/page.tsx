"use client";

import React, { useState, useEffect, Suspense, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { trackOrder, Order, formatVND } from "@/lib/api";
import { Package, Clock, CheckCircle2, Truck, Sparkles, AlertCircle, Loader2 } from "lucide-react";

function TrackingContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || "";

  const [orderCode, setOrderCode] = useState(initialQuery);
  const [contact, setContact] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = useCallback(async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!orderCode.trim() && !contact.trim()) {
      setErrorMsg("Vui lòng nhập Mã đơn hàng hoặc Số điện thoại/Email để tra cứu.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setHasSearched(true);

    try {
      const data = await trackOrder(orderCode.trim(), contact.trim());
      setOrders(data);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Không tìm thấy đơn hàng nào khớp với thông tin đã nhập.");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [orderCode, contact]);

  useEffect(() => {
    if (initialQuery) {
      setOrderCode(initialQuery);
      trackOrder(initialQuery.trim())
        .then((data) => {
          setOrders(data);
          setHasSearched(true);
        })
        .catch((err) => {
          setErrorMsg(err instanceof Error ? err.message : "Không tìm thấy đơn hàng.");
          setHasSearched(true);
        });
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
    <div className="min-h-screen bg-[#FCFBF9] py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Tracking Card matching user reference image exactly */}
        <div className="bg-white border border-[#EAE6E1] p-6 sm:p-10 shadow-xs">
          {/* Header Title & Instruction */}
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3D2B1F] tracking-tight">
            Kiểm tra đơn hàng của bạn
          </h1>
          <p className="text-xs sm:text-sm text-[#55473F] mt-2 mb-6 sm:mb-8 font-sans leading-relaxed">
            Để tra cứu, vui lòng nhập Mã đơn hàng &amp; Số điện thoại (hoặc Email) bạn đã sử dụng khi đặt hàng.
          </p>

          {/* Form with 2 side-by-side inputs */}
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
              {/* Field 1: Mã đơn hàng */}
              <div className="space-y-1.5">
                <label className="block text-xs sm:text-sm font-bold text-[#3D2B1F]">
                  Mã đơn hàng:
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: 12345"
                  value={orderCode}
                  onChange={(e) => setOrderCode(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm border border-[#C8C2BC] bg-white text-[#3D2B1F] placeholder-[#9E968E] focus:outline-none focus:border-[#4A3324] transition-colors"
                />
              </div>

              {/* Field 2: Số điện thoại hoặc Email */}
              <div className="space-y-1.5">
                <label className="block text-xs sm:text-sm font-bold text-[#3D2B1F]">
                  Số điện thoại hoặc Email:
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: 0987654321"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm border border-[#C8C2BC] bg-white text-[#3D2B1F] placeholder-[#9E968E] focus:outline-none focus:border-[#4A3324] transition-colors"
                />
              </div>
            </div>

            {/* Action Button: Tra Cứu */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="px-8 sm:px-10 py-2.5 sm:py-3 bg-[#4A3324] hover:bg-[#342419] text-white font-sans text-xs sm:text-sm tracking-wide font-medium transition cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2 shadow-xs"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Đang tra cứu...</span>
                  </>
                ) : (
                  <span>Tra Cứu</span>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Error Alert Box */}
        {errorMsg && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Empty Search Result Notice */}
        {hasSearched && !loading && orders.length === 0 && !errorMsg && (
          <div className="mt-6 p-8 bg-white border border-[#EAE6E1] text-center">
            <Package className="w-10 h-10 text-[#8E5B32] mx-auto mb-2" />
            <p className="font-serif font-bold text-base text-[#3D2B1F]">
              Không tìm thấy đơn hàng
            </p>
            <p className="text-xs text-[#6B5E57] mt-1">
              Vui lòng kiểm tra lại chính xác Mã đơn hàng hoặc Số điện thoại/Email bạn đã nhập.
            </p>
          </div>
        )}

        {/* Order Results List */}
        {orders.length > 0 && (
          <div className="space-y-6 mt-8">
            <div className="flex items-center justify-between pb-2 border-b border-[#EAE6E1]">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#8E5B32]">
                Kết quả: Tìm thấy {orders.length} đơn hàng
              </h2>
              <span className="text-xs text-[#6B5E57]">
                Cập nhật theo thời gian thực
              </span>
            </div>

            {orders.map((ord) => {
              const statusInfo = getStatusBadge(ord.order_status);
              const StatusIcon = statusInfo.icon;

              return (
                <div
                  key={ord.order_code}
                  className="bg-white border border-[#EAE6E1] p-6 sm:p-8 space-y-6 shadow-xs"
                >
                  {/* Order Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EAE6E1]">
                    <div>
                      <span className="text-[11px] font-semibold text-[#8E5B32] uppercase">
                        Mã đơn hàng:
                      </span>
                      <h3 className="font-mono font-bold text-lg text-[#4A3324]">
                        {ord.order_code}
                      </h3>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold border ${statusInfo.color}`}
                    >
                      <StatusIcon className="w-3.5 h-3.5" />
                      <span>{statusInfo.label}</span>
                    </div>
                  </div>

                  {/* Customer and Shipping Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#55473F] bg-[#FAF8F5] p-4 border border-[#EAE6E1]">
                    <div>
                      <p className="font-semibold text-[#3D2B1F]">Người nhận:</p>
                      <p>{ord.customer_name} • {ord.customer_phone}</p>
                      {ord.customer_email && <p>{ord.customer_email}</p>}
                    </div>
                    <div>
                      <p className="font-semibold text-[#3D2B1F]">Địa chỉ giao hàng:</p>
                      <p>{ord.shipping_address}, {ord.city}</p>
                      <p className="text-[11px] text-[#8E5B32] mt-0.5">
                        Phương thức: {ord.payment_method?.toUpperCase()} • Thanh toán: {ord.payment_status === "paid" ? "Đã thanh toán" : "Chưa thanh toán"}
                      </p>
                    </div>
                  </div>

                  {/* Custom Note Tag */}
                  {ord.custom_embroidery_note && (
                    <div className="p-3 bg-[#FAF8F5] border border-[#EAE6E1] text-xs">
                      <span className="font-bold text-[#5A3825] flex items-center gap-1 mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Ghi chú cho shop:
                      </span>
                      <p className="text-[#3D2B1F] italic">&ldquo;{ord.custom_embroidery_note}&rdquo;</p>
                    </div>
                  )}

                  {/* Ordered Items */}
                  {ord.items && ord.items.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-bold text-[#3D2B1F] uppercase tracking-wider">
                        Sản phẩm trong đơn:
                      </h4>
                      <div className="divide-y divide-[#F0ECE7]">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="py-2.5 first:pt-0 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-3">
                              {it.imageUrl && (
                                <img
                                  src={it.imageUrl}
                                  alt={it.productName}
                                  className="w-12 h-12 object-contain border border-[#EAE6E1] bg-[#FAF8F5]"
                                  onError={(e) => {
                                    (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                                  }}
                                />
                              )}
                              <div>
                                <p className="font-bold text-[#3D2B1F]">{it.productName}</p>
                                <p className="text-[11px] text-[#8E5B32]">
                                  {it.variant} • Số lượng: {it.quantity}
                                </p>
                                {it.customText && (
                                  <p className="text-[10px] text-[#5A3825] font-medium">
                                    Ghi chú: &ldquo;{it.customText}&rdquo;
                                  </p>
                                )}
                              </div>
                            </div>
                            <span className="font-bold text-[#5A3825]">
                              {formatVND(it.unitPrice * it.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Total and Date */}
                  <div className="pt-4 border-t border-[#EAE6E1] flex items-center justify-between">
                    <span className="text-xs text-[#786C64]">
                      Ngày đặt: {ord.created_at ? new Date(ord.created_at).toLocaleString("vi-VN") : "Hôm nay"}
                    </span>
                    <div className="text-right">
                      <span className="text-xs text-[#55473F] mr-2">Tổng tiền:</span>
                      <span className="font-serif font-bold text-lg text-[#5A3825]">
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
    </div>
  );
}

export default function TrackingPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center font-sans text-xs text-[#55473F]">Đang tải trang tra cứu...</div>}>
      <TrackingContent />
    </Suspense>
  );
}
