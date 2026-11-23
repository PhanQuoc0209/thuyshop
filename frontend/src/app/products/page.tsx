"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Product, fetchProducts, formatVND } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { useChat } from "@/context/ChatContext";
import { Search, ShoppingBag, Zap, MessageSquare, Check } from "lucide-react";

const CATEGORIES = [
  { label: "Tất cả", slug: "all" },
  { label: "Túi Dạ Hội & Cốp Tiệc", slug: "tui-da-hoi" },
  { label: "Túi Quả Trứng Độc Bản", slug: "tui-qua-trung" },
  { label: "Túi Thiết Kế & Hoa Voan", slug: "tui-thiet-ke" },
  { label: "Túi Xách Da Cao Cấp", slug: "tui-da-cao-cap" },
];

const DEFAULT_VARIANTS = ["Phiên bản Tiêu Chuẩn", "Bản Cao Cấp Đính Kèm Quai Ngọc", "Bản Giới Hạn Tặng Kèm Hộp"];

interface CatalogItemProps {
  product: Product;
}

function CatalogItem({ product }: CatalogItemProps) {
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useCart();
  const { openChatWithProduct } = useChat();

  const images = product.images && product.images.length > 0 ? product.images : [product.primary_image];
  const variants = product.variants && product.variants.length > 0 ? product.variants : DEFAULT_VARIANTS;

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  const cleanName = product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "");

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: images[activeImgIndex] || product.primary_image,
      variant: selectedVariant,
      customText: "",
      quantity: 1,
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: images[activeImgIndex] || product.primary_image,
      variant: selectedVariant,
      customText: "",
      quantity: 1,
    });
    router.push("/checkout");
  };

  return (
    <div className="bg-white border border-[#EAE6E1] p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
      <div>
        {/* Product Title at TOP matching Image 5 */}
        <div className="mb-3.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E5B32] block mb-1">
            {product.category}
          </span>
          <h2 className="font-serif font-bold text-base sm:text-lg text-[#3D2B1F] tracking-wide line-clamp-2">
            {cleanName}
          </h2>
        </div>

        {/* Big Showcase Image matching Image 5 & 6 - NO rounded corners */}
        <div className="relative aspect-square sm:aspect-[4/3] bg-[#FAF8F5] border border-[#EAE6E1] p-4 flex items-center justify-center overflow-hidden group">
          <img
            src={images[activeImgIndex]}
            alt={cleanName}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/products/tui-v3-1.jpg";
            }}
          />

          {product.badge && (
            <div className="absolute top-3 left-3 z-10 pointer-events-none">
              <span className="text-[10px] font-bold text-white bg-[#5A3825] px-2 py-0.5 tracking-wider uppercase">
                {product.badge}
              </span>
            </div>
          )}
        </div>

        {/* Thumbnail Gallery Row matching Image 6 - Click to change main image */}
        {images.length > 1 && (
          <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1.5 scrollbar-thin">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImgIndex(idx)}
                className={`w-16 h-16 sm:w-20 sm:h-20 bg-white border-2 flex-shrink-0 p-1 transition cursor-pointer ${
                  activeImgIndex === idx
                    ? "border-[#4A3324] ring-1 ring-[#4A3324]"
                    : "border-[#EAE6E1] opacity-70 hover:opacity-100"
                }`}
                title={`Ảnh ${idx + 1}`}
              >
                <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        )}

        {/* Product Introduction, Price & Variants matching user request */}
        <div className="mt-4 space-y-3">
          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-lg sm:text-xl font-bold text-[#5A3825]">
              {formatVND(product.price)}
            </span>
            {product.regular_price > product.price && (
              <span className="text-xs sm:text-sm text-[#A89F91] line-through">
                {formatVND(product.regular_price)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#55473F] leading-relaxed line-clamp-3">
            {product.short_description || product.description}
          </p>

          {/* Variant / Color Picker so customer can choose */}
          <div>
            <span className="text-[11px] font-bold text-[#3D2B1F] uppercase tracking-wider block mb-1.5">
              Màu sắc / Phiên bản: <span className="text-[#5A3825] font-semibold">{selectedVariant}</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {variants.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSelectedVariant(v)}
                  className={`px-3 py-1.5 text-xs border transition cursor-pointer font-medium flex items-center gap-1.5 ${
                    selectedVariant === v
                      ? "border-[#4A3324] bg-[#4A3324]/5 text-[#4A3324] font-semibold"
                      : "border-[#EAE6E1] text-[#55473F] hover:bg-[#FAF8F5]"
                  }`}
                >
                  <span>{v}</span>
                  {selectedVariant === v && <Check className="w-3 h-3 text-[#4A3324]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons: Add to cart, Buy now, Shopee chat */}
      <div className="mt-5 pt-4 border-t border-[#F0ECE7] space-y-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="py-2.5 px-3 border border-[#4A3324] text-[#4A3324] hover:bg-[#FAF8F5] font-sans text-xs uppercase tracking-wider font-medium transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Thêm giỏ</span>
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="py-2.5 px-3 bg-[#4A3324] hover:bg-[#342419] text-white font-sans text-xs uppercase tracking-wider font-medium transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Zap className="w-4 h-4" />
            <span>Mua ngay</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            openChatWithProduct({
              id: product.id,
              name: cleanName,
              price: product.price,
              image: images[activeImgIndex] || product.primary_image,
            });
          }}
          className="w-full py-2 px-3 bg-[#FAF8F5] hover:bg-[#F2ECE4] border border-[#EAE6E1] text-[#633917] font-sans text-[11px] font-medium tracking-wide transition flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#BE185D]" />
          <span>Nhắn tin tư vấn với Shop</span>
        </button>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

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
      return a.id - b.id;
    });

  return (
    <div className="min-h-screen bg-[#FCFBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb matching Image 5 */}
        <div className="mb-6 flex items-center gap-1.5 text-xs text-[#8E5B32]">
          <Link href="/" className="text-[#8E5B32] hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#3D2B1F] font-semibold">Danh mục sản phẩm</span>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 sm:p-5 border border-[#EAE6E1] mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setActiveCategory(cat.slug)}
                className={`px-4 py-2 text-xs font-medium tracking-wider uppercase transition cursor-pointer ${
                  activeCategory === cat.slug
                    ? "bg-[#4A3324] text-white"
                    : "bg-[#FAF8F5] text-[#55473F] hover:bg-[#EAE6E1] border border-[#EAE6E1]"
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
                className="w-full pl-9 pr-3 py-2 text-xs border border-[#EAE6E1] bg-[#FAF8F5] focus:bg-white focus:outline-none focus:border-[#4A3324]"
              />
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 text-xs border border-[#EAE6E1] bg-[#FAF8F5] text-[#3D2B1F] focus:outline-none font-medium cursor-pointer"
            >
              <option value="featured">Nổi bật nhất</option>
              <option value="price-asc">Giá: Thấp đến Cao</option>
              <option value="price-desc">Giá: Cao đến Thấp</option>
            </select>
          </div>
        </div>

        {/* 2-Column Products Grid matching Image 5 & Image 6 */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-96 bg-[#EFECE6] border border-[#EAE6E1]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white border border-[#EAE6E1] p-8">
            <p className="font-serif font-bold text-lg text-[#3D2B1F]">
              Không tìm thấy sản phẩm phù hợp.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 px-8 py-2.5 bg-[#4A3324] text-white text-xs font-sans tracking-[0.15em] uppercase font-medium hover:bg-[#3D2B1F] cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filtered.map((prod) => (
              <CatalogItem key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
