"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import HeroSection from "@/components/mira/HeroSection";
import ProductCard from "@/components/mira/ProductCard";
import ProductDetailModal from "@/components/mira/ProductDetailModal";
import SpotlightSlider from "@/components/mira/SpotlightSlider";
import FeedbackSection from "@/components/mira/FeedbackSection";
import { Product, fetchProducts } from "@/lib/api";
import { Layers, ArrowRight } from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);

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
  const displayedProducts = sortedProducts.slice(0, visibleCount);

  return (
    <div className="flex flex-col min-h-screen bg-[#FCFBF9]">
      {/* Hero Section (Image 2) */}
      <HeroSection />

      {/* Main Product Catalog Section (Image 3) */}
      <section id="catalog" className="py-14 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Product Cards 2-Column Grid matching Image 3 */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 bg-[#EFECE6] border border-[#EAE6E1]" />
            ))}
          </div>
        ) : displayedProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#EAE6E1] p-8">
            <Layers className="w-12 h-12 text-[#8E5B32] mx-auto mb-3" />
            <p className="text-base font-serif font-bold text-[#3D230D]">
              Đang cập nhật sản phẩm.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {displayedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenDetail={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>

            {/* Load More Button matching Image 3 */}
            <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
              {visibleCount < sortedProducts.length ? (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => Math.min(prev + 4, sortedProducts.length))}
                  className="px-10 py-3 rounded-full border border-[#4A3324] text-[#4A3324] bg-white hover:bg-[#4A3324] hover:text-white transition-all duration-300 font-sans text-xs tracking-[0.2em] uppercase font-medium shadow-xs cursor-pointer"
                >
                  XEM THÊM
                </button>
              ) : (
                <Link
                  href="/products"
                  className="px-10 py-3 rounded-full border border-[#4A3324] text-[#4A3324] bg-white hover:bg-[#4A3324] hover:text-white transition-all duration-300 font-sans text-xs tracking-[0.2em] uppercase font-medium shadow-xs cursor-pointer inline-flex items-center gap-2"
                >
                  <span>XEM TẤT CẢ ({sortedProducts.length} MẪU)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </>
        )}
      </section>

      {/* Spotlight Feature Slider (Image 4) */}
      <SpotlightSlider
        products={sortedProducts}
        onOpenDetail={(p) => setSelectedProduct(p)}
      />

      {/* Customer Feedback (Image 5) */}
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
