"use client";

import React, { useState, useEffect } from "react";
import HeroSection from "@/components/mira/HeroSection";
import ProductCard from "@/components/mira/ProductCard";
import ProductDetailModal from "@/components/mira/ProductDetailModal";
import ShowcaseBanner from "@/components/mira/ShowcaseBanner";
import SpotlightSlider from "@/components/mira/SpotlightSlider";
import FeedbackSection from "@/components/mira/FeedbackSection";
import { Product, fetchProducts } from "@/lib/api";
import { Sparkles, Layers } from "lucide-react";

const CATEGORIES = [
  { label: "Tất cả sản phẩm (27+)", slug: "all" },
  { label: "Túi Dạ Hội & Cốp Tiệc", slug: "tui-da-hoi" },
  { label: "Túi Quả Trứng Độc Bản", slug: "tui-qua-trung" },
  { label: "Túi Thiết Kế & Hoa Voan", slug: "tui-thiet-ke" },
  { label: "Túi Xách Da Cao Cấp", slug: "tui-da-cao-cap" },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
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

  const filteredProducts =
    activeCategory === "all"
      ? sortedProducts
      : sortedProducts.filter(
          (p) => p.category_slug === activeCategory || p.category.toLowerCase().includes(activeCategory)
        );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Main Product Catalog Section */}
      <section id="to-product" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Header & Subtitle */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10">
          <div className="reveal-on-scroll inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFE8DE] text-[#633917] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#BE185D]" />
            <span>Bộ Sưu Tập Túi Xách & Cốp Dạ Hội</span>
          </div>
          <h2 className="reveal-on-scroll reveal-delay-1 text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#3D230D]">
            Khám phá 29 Mẫu Túi Cao Cấp & Độc Bản ೀ
          </h2>
          <p className="reveal-on-scroll reveal-delay-2 mt-2 text-sm sm:text-base text-[#6B5E57]">
            Tất cả sản phẩm đều được sắp xếp theo đúng thứ tự (Mẫu 1 đến Mẫu 29), chế tác thủ công tinh xảo, chụp ảnh sắc nét 100% không che khuất bất kỳ chi tiết quai xách, dây xích hay khóa kim loại.
          </p>

          {/* Category Filter Tabs */}
          <div className="reveal-on-scroll reveal-delay-3 flex flex-wrap items-center justify-center gap-2 mt-8">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#633917] text-white shadow-md"
                      : "bg-white text-[#55473F] hover:bg-[#EFE8DE] border border-[#E8DFD5]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 bg-[#EFE8DE] rounded-3xl" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E8DFD5] p-8">
            <Layers className="w-12 h-12 text-[#8E5B32] mx-auto mb-3" />
            <p className="text-base font-serif font-bold text-[#3D230D]">
              Chưa có sản phẩm trong danh mục này.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className="mt-4 px-5 py-2 rounded-xl bg-[#633917] text-white text-xs font-bold uppercase tracking-wider"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onOpenDetail={(p) => setSelectedProduct(p)}
              />
            ))}
          </div>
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
