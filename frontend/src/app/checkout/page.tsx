"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { createOrder, formatVND } from "@/lib/api";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  Banknote,
  QrCode,
  Sparkles,
  ArrowLeft,
  AlertCircle,
  Loader2,
  Lock,
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "Hà Nội",
    notes: "",
    customEmbroideryNote: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const shippingFee = subtotal >= 1000000 ? 0 : 30000;
  const totalAmount = subtotal + shippingFee;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim()) {
      setErrorMsg("Vui lòng nhập Họ và tên người nhận hàng.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 9) {
      setErrorMsg("Vui lòng nhập số điện thoại hợp lệ để xác nhận đơn hàng.");
      return;
    }
    if (!formData.address.trim()) {
      setErrorMsg("Vui lòng nhập địa chỉ nhận hàng chi tiết.");
      return;
    }
    if (cart.length === 0) {
      setErrorMsg("Giỏ hàng của bạn đang trống. Vui lòng chọn sản phẩm trước.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customer: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || undefined,
          address: formData.address.trim(),
          city: formData.city,
          notes: formData.notes.trim() || undefined,
        },
        items: cart.map((it) => ({
          productId: it.productId,
          productName: it.name,
          variant: it.variant,
          customText: it.customText,
          quantity: it.quantity,
          unitPrice: it.price,
          imageUrl: it.image,
        })),
        paymentMethod,
        customEmbroideryNote: formData.customEmbroideryNote.trim() || undefined,
        notes: formData.notes.trim() || undefined,
      };

      const result = await createOrder(payload);

      if (result.success && result.data?.orderCode) {
        clearCart();
        router.push(`/order-success?code=${result.data.orderCode}`);
      } else {
        throw new Error(result.error || "Không thể tạo đơn hàng.");
      }
    } catch (err: unknown) {
      console.error(err);
      setErrorMsg(err instanceof Error ? err.message : "Đã xảy ra lỗi khi tạo đơn hàng. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-3xl border border-[#E8DFD5] p-10 shadow-sm">
          <h2 className="font-serif font-bold text-2xl text-[#3D230D]">
            Giỏ hàng của bạn đang trống
          </h2>
          <p className="mt-2 text-sm text-[#6B5E57]">
            Bạn chưa chọn món đồ nào để thanh toán. Hãy ghé xem các mẫu túi cốp xinh xắn nhé!
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#633917] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#502A0B] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại cửa hàng</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      {/* Top Breadcrumb */}
      <div className="mb-6">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#8E5B32] hover:text-[#633917] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tiếp tục chọn thêm mẫu</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Form: Customer Information */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl border border-[#E8DFD5] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between pb-6 border-b border-[#E8DFD5]">
              <div>
                <h1 className="font-serif font-bold text-2xl text-[#3D230D]">
                  Thông tin thanh toán & Giao hàng
                </h1>
                <p className="text-xs text-[#786C64] mt-1">
                  Thúy Shop bảo mật tuyệt đối thông tin khách hàng và liên hệ xác nhận trước khi giao hàng.
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-emerald-700 text-xs font-medium bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <Lock className="w-3.5 h-3.5" />
                <span>Bảo mật 100%</span>
              </div>
            </div>

            {errorMsg && (
              <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-1.5">
                  Họ và tên người nhận <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="VD: Nguyễn Thu Trang"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-sm text-[#3D230D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#633917]/20"
                />
              </div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-1.5">
                    Số điện thoại <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="VD: 0988123456"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-sm text-[#3D230D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#633917]/20"
                  />
                  <span className="text-[10px] text-[#8E5B32] mt-1 block">
                    (Dùng để tra cứu lịch sử đơn hàng & bảo hành)
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-1.5">
                    Email nhận hóa đơn (Không bắt buộc)
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="VD: thutrang@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-sm text-[#3D230D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#633917]/20"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-1.5">
                  Địa chỉ giao hàng chi tiết <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="Số nhà, tên đường, ngõ ngách, tòa nhà chung cư, phường xã..."
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-sm text-[#3D230D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#633917]/20"
                />
              </div>

              {/* City Selection */}
              <div>
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-1.5">
                  Tỉnh / Thành phố
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-sm text-[#3D230D] focus:bg-white focus:outline-none font-medium cursor-pointer"
                >
                  <option value="Hà Nội">Hà Nội (Hỏa tốc trong ngày / 1-2 ngày)</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh (2-3 ngày)</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Hải Phòng">Hải Phòng</option>
                  <option value="Cần Thơ">Cần Thơ</option>
                  <option value="Bình Dương">Bình Dương</option>
                  <option value="Đồng Nai">Đồng Nai</option>
                  <option value="Quảng Ninh">Quảng Ninh</option>
                  <option value="Khác">Tỉnh thành khác</option>
                </select>
              </div>

              {/* Custom Embroidery & Personalization Instruction */}
              <div className="p-4 rounded-2xl bg-[#FDF2F4] border border-[#BE185D]/20">
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#BE185D] uppercase tracking-wider mb-1.5">
                  <Sparkles className="w-4 h-4 text-[#BE185D]" />
                  <span>Yêu cầu khắc tên chung / Lời chúc viết thiệp tặng bạn</span>
                </label>
                <textarea
                  name="customEmbroideryNote"
                  rows={2}
                  placeholder="VD: Cốp da khắc chữ 'Thu Trang ೀ', tặng kèm thiệp viết lời chúc 'Chúc mừng sinh nhật em yêu'..."
                  value={formData.customEmbroideryNote}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8DFD5] bg-white text-xs text-[#3D230D] focus:outline-none focus:ring-1 focus:ring-[#BE185D]"
                />
              </div>

              {/* Delivery notes */}
              <div>
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-1.5">
                  Ghi chú giao hàng
                </label>
                <input
                  type="text"
                  name="notes"
                  placeholder="Giao giờ hành chính, gọi trước khi giao..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-xs text-[#3D230D] focus:bg-white focus:outline-none"
                />
              </div>

              {/* Payment Methods */}
              <div className="pt-4 border-t border-[#E8DFD5]">
                <label className="block text-xs font-bold text-[#3D230D] uppercase tracking-wider mb-3">
                  Phương thức thanh toán
                </label>

                <div className="space-y-3">
                  {/* COD */}
                  <label
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                      paymentMethod === "cod"
                        ? "border-[#633917] bg-[#633917]/5 text-[#633917]"
                        : "border-[#E8DFD5] bg-white hover:bg-[#FAF7F2] text-[#3D230D]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="text-[#633917] focus:ring-[#633917]"
                      />
                      <Banknote className="w-5 h-5 text-[#633917]" />
                      <div>
                        <p className="text-xs font-bold">Thanh toán khi nhận hàng (COD)</p>
                        <p className="text-[11px] text-[#786C64]">Kiểm tra hàng trước khi thanh toán</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">Khuyên dùng</span>
                  </label>

                  {/* Bank Transfer QR */}
                  <label
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                      paymentMethod === "bank_transfer"
                        ? "border-[#633917] bg-[#633917]/5 text-[#633917]"
                        : "border-[#E8DFD5] bg-white hover:bg-[#FAF7F2] text-[#3D230D]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank_transfer"
                        checked={paymentMethod === "bank_transfer"}
                        onChange={() => setPaymentMethod("bank_transfer")}
                        className="text-[#633917] focus:ring-[#633917]"
                      />
                      <QrCode className="w-5 h-5 text-[#633917]" />
                      <div>
                        <p className="text-xs font-bold">Chuyển khoản Ngân hàng (VietQR)</p>
                        <p className="text-[11px] text-[#786C64]">Xác nhận tức thì qua mã QR tự động</p>
                      </div>
                    </div>
                  </label>

                  {/* VNPAY */}
                  <label
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                      paymentMethod === "vnpay"
                        ? "border-[#633917] bg-[#633917]/5 text-[#633917]"
                        : "border-[#E8DFD5] bg-white hover:bg-[#FAF7F2] text-[#3D230D]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="vnpay"
                        checked={paymentMethod === "vnpay"}
                        onChange={() => setPaymentMethod("vnpay")}
                        className="text-[#633917] focus:ring-[#633917]"
                      />
                      <CreditCard className="w-5 h-5 text-[#633917]" />
                      <div>
                        <p className="text-xs font-bold">Cổng VNPAY (Thẻ ATM, Visa, MasterCard)</p>
                        <p className="text-[11px] text-[#786C64]">Giảm 10.000đ khi quét mã VNPAY-QR</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 px-6 rounded-2xl bg-[#633917] hover:bg-[#502A0B] text-white font-bold text-sm uppercase tracking-wider shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-6"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Đang xử lý đơn hàng...</span>
                  </>
                ) : (
                  <span>XÁC NHẬN ĐẶT HÀNG ({formatVND(totalAmount)})</span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Summary: Order Items */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl border border-[#E8DFD5] p-6 sm:p-8 shadow-sm sticky top-28">
            <h2 className="font-serif font-bold text-lg text-[#3D230D] pb-4 border-b border-[#E8DFD5]">
              Đơn hàng của bạn ({cart.length} món)
            </h2>

            {/* Items list */}
            <div className="py-4 divide-y divide-[#F4EFEA] max-h-80 overflow-y-auto space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex gap-3.5 items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-[#E8DFD5] flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#3D230D] line-clamp-1">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-[#8E5B32]">
                      {item.variant} • SL: {item.quantity}
                    </p>
                    {item.customText && (
                      <span className="text-[10px] font-semibold text-[#BE185D] block">
                        Khắc: &ldquo;{item.customText}&rdquo;
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-[#633917] flex-shrink-0">
                    {formatVND(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="pt-4 border-t border-[#E8DFD5] space-y-2.5 text-xs text-[#55473F]">
              <div className="flex justify-between">
                <span>Tạm tính tiền hàng:</span>
                <span className="font-semibold text-[#3D230D]">{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển toàn quốc:</span>
                <span className="font-semibold text-[#3D230D]">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-600 font-bold">Miễn phí (Freeship)</span>
                  ) : (
                    formatVND(shippingFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Khắc tên nghệ thuật:</span>
                <span className="text-[#BE185D] font-bold">Miễn phí (0₫)</span>
              </div>

              <div className="pt-3 border-t border-[#E8DFD5] flex justify-between items-baseline">
                <span className="text-sm font-bold text-[#3D230D]">Tổng thanh toán:</span>
                <span className="font-serif font-bold text-xl text-[#633917]">
                  {formatVND(totalAmount)}
                </span>
              </div>
            </div>

            {/* Guarantee Pills */}
            <div className="mt-6 pt-6 border-t border-[#E8DFD5] space-y-2 text-[11px] text-[#786C64]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#633917]" />
                <span>Kiểm tra hàng trước khi thanh toán tiền mặt</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#633917]" />
                <span>Giao hàng tận nơi toàn quốc qua ViettelPost / GHTK</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
