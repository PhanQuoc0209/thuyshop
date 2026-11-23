"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Search, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Trang chủ", href: "/" },
    { label: "Danh mục sản phẩm", href: "/products" },
    { label: "Tra cứu đơn hàng", href: "/tracking" },
    { label: "Quản trị Khách hàng", href: "/admin", badge: "Admin" },
  ];

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-[#633917] text-white text-xs py-1.5 px-4 text-center font-medium tracking-wide">
        <span>✨ Miễn phí vận chuyển toàn quốc cho đơn hàng từ 1.000.000đ • Cam kết chất lượng da cao cấp ೀ</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD5] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link
                href="/"
                onClick={() => {
                  if (pathname === "/") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                className="flex items-center gap-3 group cursor-pointer"
              >
                <img
                  src="/images/logo.png"
                  alt="Thúy Shop - Túi Xách Cao Cấp"
                  className="h-12 md:h-14 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      if (link.href === "/" && pathname === "/") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={`relative py-2 text-sm font-medium transition-colors hover:text-[#633917] ${
                      isActive ? "text-[#633917] font-semibold" : "text-[#55473F]"
                    }`}
                  >
                    {link.label}
                    {link.badge && (
                      <span className="ml-1.5 px-1.5 py-0.5 text-[10px] rounded bg-[#BE185D]/10 text-[#BE185D] font-semibold">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#633917] rounded-full animate-in fade-in" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <Link
                href="/products"
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#EFE8DE] text-[#55473F] transition"
                title="Tìm kiếm sản phẩm"
              >
                <Search className="w-5 h-5" />
              </Link>

              {/* Cart Button */}
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center justify-center w-11 h-11 rounded-full bg-white border border-[#E8DFD5] hover:border-[#633917] text-[#3D230D] shadow-sm transition group cursor-pointer"
                aria-label="Giỏ hàng"
              >
                <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 text-[11px] font-bold text-white bg-[#BE185D] rounded-full ring-2 ring-white animate-in zoom-in">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[#3D230D] hover:bg-[#EFE8DE]"
                aria-label="Mở menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative ml-auto w-4/5 max-w-sm h-full bg-[#FAF7F2] shadow-2xl p-6 flex flex-col justify-between z-10 border-l border-[#E8DFD5]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD5]">
                <Link
                  href="/"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (pathname === "/") {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                >
                  <img
                    src="/images/logo.png"
                    alt="Thúy Shop - Túi Xách Cao Cấp"
                    className="h-10 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-[#EFE8DE] text-[#55473F]"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mt-6 flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (link.href === "/" && pathname === "/") {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-[#3D230D] font-medium hover:bg-[#EFE8DE] transition"
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-2 py-0.5 text-[11px] rounded bg-[#BE185D]/10 text-[#BE185D] font-semibold">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E8DFD5] text-xs text-[#786C64] space-y-2">
              <p className="font-medium text-[#3D230D]">Hotline tư vấn thiết kế:</p>
              <a href="tel:0916634896" className="text-sm font-bold text-[#633917]">
                091 6634896
              </a>
              <p>Store: 135 Lê Duẩn, Hoàn Kiếm, Hà Nội</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
