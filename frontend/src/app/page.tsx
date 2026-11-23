"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import HeroSection from "@/components/mira/HeroSection";
import ProductCard from "@/components/mira/ProductCard";
import ProductDetailModal from "@/components/mira/ProductDetailModal";
import ShowcaseBanner from "@/components/mira/ShowcaseBanner";
import SpotlightSlider from "@/components/mira/SpotlightSlider";
import FeedbackSection from "@/components/mira/FeedbackSection";
import { Product, fetchProducts } from "@/lib/api";
import { Sparkles, Layers, ArrowRight } from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const sortedProducts = [...products].sort((a, b) => a.id - b.id);
  const displayedProducts = sortedProducts.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Main Product Catalog Section */}
      <section id="to-product" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header & Subtitle */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
          <h2 className="reveal-on-scroll text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
            Khám phá các mẫu túi cao cấp & độc bản ೀ
          </h2>
          <p className="reveal-on-scroll reveal-delay-1 mt-2 text-sm sm:text-base text-[#6B5E57]">
            Bộ sưu tập túi xách dạ hội và cốp da cao cấp được chế tác thủ công tinh xảo, chất liệu thượng hạng tôn vinh vẻ đẹp quý phái.
          </p>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 bg-[#EFE8DE] rounded-3xl" />
            ))}
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E8DFD5] p-8">
            <Layers className="w-12 h-12 text-[#8E5B32] mx-auto mb-3" />
            <p className="text-base font-serif font-bold text-[#3D230D]">
              Đang cập nhật sản phẩm.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {displayedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenDetail={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>

            {/* View All Button */}
            {sortedProducts.length > 6 && (
              <div className="reveal-on-scroll mt-12 text-center">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#633917] hover:bg-[#502A0B] text-white font-medium text-sm tracking-wide shadow-md hover:shadow-lg transition group cursor-pointer"
                >
                  <span>XEM TẤT CẢ SẢN PHẨM</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </>
        )}
      </section>

      {/* Middle Showcase Section */}
      <ShowcaseBanner />

      {/* Spotlight Feature Slider */}
      <SpotlightSlider
        products={sortedProducts}
        onOpenDetail={(p) => setSelectedProduct(p)}
      />

      {/* Customer Feedback */}
      <FeedbackSection />

      {/* Product Detail & Customization Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
