"use client";

import React, { useState, useEffect } from "react";
import {
  fetchCustomers,
  fetchOrders,
  fetchStats,
  updateOrderStatus,
  Customer,
  Order,
  formatVND,
} from "@/lib/api";
import {
  Users,
  ShoppingBag,
  TrendingUp,
  Clock,
  Search,
  CheckCircle2,
  AlertCircle,
  Truck,
  Sparkles,
  Phone,
  MapPin,
  RefreshCw,
  Eye,
  Filter,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<"customers" | "orders">("customers");
  const [stats, setStats] = useState({
    customersCount: 0,
    ordersCount: 0,
    totalRevenue: 0,
    pendingOrdersCount: 0,
  });

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsData, custList, orderList] = await Promise.all([
        fetchStats(),
        fetchCustomers(),
        fetchOrders(),
      ]);
      setStats(statsData);
      setCustomers(custList);
      setOrders(orderList);
    } catch (err) {
      console.error("Error loading admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateStatus = async (orderId: number, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      await updateOrderStatus(orderId, { order_status: newStatus });
      await loadData();
    } catch (err) {
      console.error(err);
      alert("Không thể cập nhật trạng thái đơn hàng.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCustomers = customers.filter(
    (c) =>
      !searchQuery.trim() ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery.trim()) ||
      (c.email && c.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredOrders = orders.filter((o) => {
    const matchStatus = statusFilter === "all" || o.order_status === statusFilter;
    const matchSearch =
      !searchQuery.trim() ||
      o.order_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer_phone.includes(searchQuery.trim());
    return matchStatus && matchSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-[#E8DFD5] gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#8E5B32]">
            Hệ thống quản trị
          </span>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#3D230D]">
            Quản trị Khách hàng & Đơn hàng ೀ
          </h1>
          <p className="text-xs text-[#786C64] mt-1">
            Lưu trữ và quản lý tập trung thông tin khách mua hàng, số điện thoại, địa chỉ và lịch sử chế tác.
          </p>
        </div>

        <button
          type="button"
          onClick={loadData}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E8DFD5] text-[#3D230D] text-xs font-semibold hover:bg-[#FAF7F2] transition shadow-xs cursor-pointer self-start md:self-auto"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-[#633917]" : ""}`} />
          <span>Làm mới dữ liệu</span>
        </button>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 my-8">
        <div className="bg-white rounded-2xl border border-[#E8DFD5] p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8E5B32] uppercase">Tổng Khách hàng</p>
            <p className="text-2xl font-serif font-bold text-[#3D230D] mt-1">
              {stats.customersCount}
            </p>
            <p className="text-[11px] text-emerald-600 mt-0.5">Đã lưu trong CSDL</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#633917]/10 text-[#633917] flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD5] p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8E5B32] uppercase">Tổng Đơn hàng</p>
            <p className="text-2xl font-serif font-bold text-[#3D230D] mt-1">
              {stats.ordersCount}
            </p>
            <p className="text-[11px] text-[#786C64] mt-0.5">Đơn hàng hoàn tất & đang xử lý</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD5] p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8E5B32] uppercase">Doanh thu bán hàng</p>
            <p className="text-2xl font-serif font-bold text-[#633917] mt-1">
              {formatVND(stats.totalRevenue)}
            </p>
            <p className="text-[11px] text-emerald-600 mt-0.5">Doanh số thực tế</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8DFD5] p-5 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8E5B32] uppercase">Đơn chờ xử lý</p>
            <p className="text-2xl font-serif font-bold text-amber-700 mt-1">
              {stats.pendingOrdersCount}
            </p>
            <p className="text-[11px] text-amber-700 mt-0.5">Cần xác nhận thêu tên</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs & Search Controls */}
      <div className="bg-white rounded-3xl border border-[#E8DFD5] shadow-xs overflow-hidden">
        {/* Tab Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-5 border-b border-[#E8DFD5] gap-4 bg-[#FAF7F2]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("customers")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2 ${
                activeTab === "customers"
                  ? "bg-[#633917] text-white shadow-xs"
                  : "bg-white text-[#55473F] hover:bg-[#EFE8DE] border border-[#E8DFD5]"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Quản lý Khách hàng ({customers.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-2 ${
                activeTab === "orders"
                  ? "bg-[#633917] text-white shadow-xs"
                  : "bg-white text-[#55473F] hover:bg-[#EFE8DE] border border-[#E8DFD5]"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Quản lý Đơn hàng ({orders.length})</span>
            </button>
          </div>

          {/* Search bar */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#8E5B32] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={
                  activeTab === "customers"
                    ? "Tìm tên, SĐT khách hàng..."
                    : "Tìm mã đơn, tên, SĐT..."
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E8DFD5] bg-white text-[#3D230D] focus:outline-none focus:ring-1 focus:ring-[#633917]"
              />
            </div>

            {activeTab === "orders" && (
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl border border-[#E8DFD5] bg-white text-[#3D230D] font-medium"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="pending">Chờ xác nhận</option>
                <option value="embroidery_in_progress">Đang khắc tên</option>
                <option value="shipping">Đang giao hàng</option>
                <option value="completed">Đã hoàn thành</option>
              </select>
            )}
          </div>
        </div>

        {/* TAB 1: CUSTOMERS TABLE */}
        {activeTab === "customers" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] text-[#8E5B32] uppercase tracking-wider font-semibold border-b border-[#E8DFD5]">
                <tr>
                  <th className="py-3.5 px-6">Khách hàng</th>
                  <th className="py-3.5 px-6">Số điện thoại</th>
                  <th className="py-3.5 px-6">Địa chỉ giao hàng</th>
                  <th className="py-3.5 px-6 text-center">Số đơn mua</th>
                  <th className="py-3.5 px-6 text-right">Tổng chi tiêu</th>
                  <th className="py-3.5 px-6">Ngày tham gia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4EFEA]">
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-sm text-[#786C64]">
                      Không tìm thấy khách hàng nào.
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-[#FAF7F2]/50 transition">
                      <td className="py-4 px-6">
                        <div className="font-bold text-sm text-[#3D230D]">{c.name}</div>
                        {c.email && (
                          <div className="text-[11px] text-[#786C64]">{c.email}</div>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-mono font-semibold text-[#633917] bg-[#EFE8DE] px-2 py-0.5 rounded-md">
                          {c.phone}
                        </span>
                      </td>
                      <td className="py-4 px-6 max-w-xs truncate text-[#55473F]">
                        {c.address} {c.city ? `, ${c.city}` : ""}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold">
                          {c.orders_count || 1} đơn
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right font-bold text-[#633917]">
                        {formatVND(c.total_spent || 0)}
                      </td>
                      <td className="py-4 px-6 text-[#786C64]">
                        {c.created_at ? new Date(c.created_at).toLocaleDateString("vi-VN") : "Hôm nay"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: ORDERS TABLE */}
        {activeTab === "orders" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF7F2] text-[#8E5B32] uppercase tracking-wider font-semibold border-b border-[#E8DFD5]">
                <tr>
                  <th className="py-3.5 px-6">Mã đơn</th>
                  <th className="py-3.5 px-6">Khách hàng</th>
                  <th className="py-3.5 px-6">Yêu cầu khắc tên</th>
                  <th className="py-3.5 px-6">Tổng tiền</th>
                  <th className="py-3.5 px-6">Trạng thái đơn</th>
                  <th className="py-3.5 px-6">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F4EFEA]">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-sm text-[#786C64]">
                      Không tìm thấy đơn hàng nào.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-[#FAF7F2]/50 transition">
                      <td className="py-4 px-6">
                        <div className="font-mono font-bold text-[#633917]">
                          {ord.order_code}
                        </div>
                        <div className="text-[10px] text-[#786C64]">
                          {ord.payment_method?.toUpperCase()}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-bold text-[#3D230D]">{ord.customer_name}</div>
                        <div className="font-mono text-[11px] text-[#8E5B32]">{ord.customer_phone}</div>
                        <div className="text-[10px] text-[#786C64] truncate max-w-xs">{ord.shipping_address}</div>
                      </td>
                      <td className="py-4 px-6 max-w-xs">
                        {ord.custom_embroidery_note ? (
                          <span className="text-[11px] font-medium text-[#BE185D] bg-[#FDF2F4] px-2 py-1 rounded-md block">
                            ✨ {ord.custom_embroidery_note}
                          </span>
                        ) : (
                          <span className="text-gray-400 italic">Không có</span>
                        )}
                      </td>
                      <td className="py-4 px-6 font-bold text-[#633917]">
                        {formatVND(ord.total_amount)}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            ord.order_status === "completed"
                              ? "bg-emerald-50 text-emerald-800"
                              : ord.order_status === "shipping"
                              ? "bg-blue-50 text-blue-800"
                              : ord.order_status === "embroidery_in_progress"
                              ? "bg-purple-50 text-purple-800"
                              : "bg-amber-50 text-amber-800"
                          }`}
                        >
                          {ord.order_status === "completed"
                            ? "Đã hoàn thành"
                            : ord.order_status === "shipping"
                            ? "Đang giao"
                            : ord.order_status === "embroidery_in_progress"
                            ? "Đang khắc tên"
                            : "Chờ xác nhận"}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <select
                          disabled={updatingId === ord.id}
                          value={ord.order_status}
                          onChange={(e) => handleUpdateStatus(ord.id!, e.target.value)}
                          className="px-2.5 py-1.5 rounded-lg border border-[#E8DFD5] bg-white text-xs text-[#3D230D] font-medium cursor-pointer"
                        >
                          <option value="pending">Chờ xác nhận</option>
                          <option value="embroidery_in_progress">Đang khắc tên</option>
                          <option value="shipping">Đang giao</option>
                          <option value="completed">Đã hoàn thành</option>
                          <option value="cancelled">Hủy đơn</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
