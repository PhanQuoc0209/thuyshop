"use client";

import React, { useState, useEffect } from "react";
import { Product, fetchProducts } from "@/lib/api";
import ProductCard from "@/components/mira/ProductCard";
import ProductDetailModal from "@/components/mira/ProductDetailModal";
import { Search } from "lucide-react";

const CATEGORIES = [
  { label: "Tất cả", slug: "all" },
  { label: "Túi Dạ Hội & Cốp Tiệc", slug: "tui-da-hoi" },
  { label: "Túi Quả Trứng Độc Bản", slug: "tui-qua-trung" },
  { label: "Túi Thiết Kế & Hoa Voan", slug: "tui-thiet-ke" },
  { label: "Túi Xách Da Cao Cấp", slug: "tui-da-cao-cap" },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Filter & Sort
  const filtered = products
    .filter((p) => {
      const matchCat =
        activeCategory === "all" ||
        p.category_slug === activeCategory ||
        p.category.toLowerCase().includes(activeCategory);
      const matchSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.short_description && p.short_description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      {/* Page Title */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-[#8E5B32] mb-1 block">
          Thúy Shop Luxury Collection
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#3D230D]">
          Danh mục sản phẩm (27+ mẫu túi) ೀ
        </h1>
        <p className="mt-2 text-sm text-[#6B5E57]">
          Bộ sưu tập cốp dạ hội, túi hình quả trứng và túi xách da cao cấp với đầy đủ hình ảnh chi tiết.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E8DFD5] shadow-xs mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat.slug
                  ? "bg-[#633917] text-white shadow-xs"
                  : "bg-[#FAF7F2] text-[#55473F] hover:bg-[#EFE8DE] border border-[#E8DFD5]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-[#8E5B32] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm theo tên túi, chất liệu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#633917]"
            />
          </div>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-[#3D230D] focus:outline-none font-medium cursor-pointer"
          >
            <option value="featured">Nổi bật nhất</option>
            <option value="price-asc">Giá: Thấp đến Cao</option>
            <option value="price-desc">Giá: Cao đến Thấp</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-96 bg-[#EFE8DE] rounded-3xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-[#E8DFD5] p-8">
          <p className="font-serif font-bold text-lg text-[#3D230D]">
            Không tìm thấy sản phẩm phù hợp.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setSearchQuery("");
            }}
            className="mt-4 px-6 py-2.5 rounded-xl bg-[#633917] text-white text-xs font-bold uppercase tracking-wider"
          >
            Xóa bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filtered.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onOpenDetail={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
