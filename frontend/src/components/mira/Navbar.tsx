"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  interface NavLinkItem {
    label: string;
    href: string;
    badge?: string;
  }

  const navLinks: NavLinkItem[] = [
    { label: "Trang chủ", href: "/" },
    { label: "Danh mục sản phẩm", href: "/products" },
    { label: "Bộ sưu tập mới", href: "/#spotlight" },
    { label: "Tra cứu đơn hàng", href: "/tracking" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE6E1] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Logo matching Image 1 */}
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
                  className="h-9 sm:h-11 md:h-12 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Desktop Navigation matching Image 1 - aligned right next to cart */}
            <div className="hidden md:flex items-center ml-auto space-x-6 lg:space-x-9">
              <nav className="flex items-center space-x-6 lg:space-x-8">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.href === "/" && pathname === "/");
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => {
                        if (link.href === "/" && pathname === "/") {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }
                      }}
                      className={`relative py-2 text-xs lg:text-sm whitespace-nowrap transition-colors tracking-wide ${
                        isActive
                          ? "text-[#3D2B1F] font-semibold border-b-2 border-[#5B3A29] pb-1.5"
                          : "text-[#55473F] hover:text-[#3D2B1F] font-normal"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Right Cart matching Image 1 */}
              <div className="flex items-center pl-2">
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="relative flex items-center justify-center text-[#3D2B1F] hover:text-[#5B3A29] transition group cursor-pointer p-1.5"
                  aria-label="Giỏ hàng"
                >
                  <ShoppingCart className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <span className="absolute -top-1 -right-2 flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-bold text-white bg-[#C23A3A] rounded-full">
                    {totalItems}
                  </span>
                </button>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center space-x-3">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center justify-center text-[#3D2B1F] p-1.5"
                aria-label="Giỏ hàng"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-2 flex items-center justify-center min-w-4 h-4 px-1 text-[10px] font-bold text-white bg-[#C23A3A] rounded-full">
                  {totalItems}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="flex items-center justify-center w-9 h-9 text-[#3D2B1F]"
                aria-label="Mở menu"
              >
                <Menu className="w-5 h-5" />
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
