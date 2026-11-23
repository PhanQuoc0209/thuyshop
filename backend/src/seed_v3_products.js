// Seed script for Thuy Shop 29 Bag Models (Exact sequential order from v3 docx)
const db = require("./db");

const products = [
  {
    "id": 1,
    "name": "Clutch Hoa Hồng 3D Đính Ngọc Trai Khung Bạc",
    "slug": "tui-1",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 3000000,
    "regular_price": 3449999,
    "primary_image": "/images/products/tui-v3-1.jpg",
    "images": [
      "/images/products/tui-v3-1.jpg",
      "/images/products/tui-v3-2.jpg"
    ],
    "variants": [
      "Trắng - dây xích",
      "Trắng - dây đeo cổ tay"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "BEST SELLER",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Hoa Hồng 3D Đính Ngọc Trai Khung Bạc. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 2,
    "name": "Túi Hình Quả Trứng Trơn Quai Hạt Tròn / Ngọc Trai",
    "slug": "tui-2",
    "category": "Túi Quả Trứng Độc Bản",
    "category_slug": "tui-qua-trung",
    "price": 2500000,
    "regular_price": 2875000,
    "primary_image": "/images/products/tui-v3-3.jpg",
    "images": [
      "/images/products/tui-v3-3.jpg",
      "/images/products/tui-v3-4.jpg",
      "/images/products/tui-v3-5.jpg",
      "/images/products/tui-v3-6.jpg",
      "/images/products/tui-v3-7.jpg",
      "/images/products/tui-v3-8.jpg"
    ],
    "variants": [
      "Vàng ánh kim",
      "Bạc ánh kim",
      "Trắng ngọc trai",
      "Đen vân",
      "Nâu vân gỗ",
      "Hồng vân"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "BEST SELLER",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 6 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Hình Quả Trứng Trơn Quai Hạt Tròn / Ngọc Trai. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 3,
    "name": "Túi Hộp Khung Kim Loại Đính Hoa Đá & Ngọc Trai Uốn Lượn",
    "slug": "tui-3",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 11700000,
    "regular_price": 13454999,
    "primary_image": "/images/products/tui-v3-9.jpg",
    "images": [
      "/images/products/tui-v3-9.jpg",
      "/images/products/tui-v3-10.jpg"
    ],
    "variants": [
      "Vàng gold",
      "Bạc"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Hộp Khung Kim Loại Đính Hoa Đá & Ngọc Trai Uốn Lượn. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 4,
    "name": "Túi Hộp Hoa Voan 3D Quai Tròn Kim Loại",
    "slug": "tui-4",
    "category": "Túi Thiết Kế & Hoa Voan",
    "category_slug": "tui-thiet-ke",
    "price": 2300000,
    "regular_price": 2645000,
    "primary_image": "/images/products/tui-v3-11.jpg",
    "images": [
      "/images/products/tui-v3-11.jpg",
      "/images/products/tui-v3-12.jpg",
      "/images/products/tui-v3-13.jpg",
      "/images/products/tui-v3-14.jpg",
      "/images/products/tui-v3-15.jpg",
      "/images/products/tui-v3-16.jpg"
    ],
    "variants": [
      "Kem",
      "Hồng nhạt",
      "Đen",
      "Trắng",
      "Hồng đậm",
      "Cam nhạt"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "HOT DEAL",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 6 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Hộp Hoa Voan 3D Quai Tròn Kim Loại. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 5,
    "name": "Túi Vỏ Sò Kim Loại Bạc Quai Ngọc Trai",
    "slug": "tui-5",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 2000000,
    "regular_price": 2300000,
    "primary_image": "/images/products/tui-v3-17.jpg",
    "images": [
      "/images/products/tui-v3-17.jpg"
    ],
    "variants": [
      "Bạc"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 1 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Vỏ Sò Kim Loại Bạc Quai Ngọc Trai. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 6,
    "name": "Túi Lông Xù Đính Dây Ngọc Trai / Khóa Da",
    "slug": "tui-6",
    "category": "Túi Thiết Kế & Hoa Voan",
    "category_slug": "tui-thiet-ke",
    "price": 4100000,
    "regular_price": 4715000,
    "primary_image": "/images/products/tui-v3-18.jpg",
    "images": [
      "/images/products/tui-v3-18.jpg",
      "/images/products/tui-v3-19.jpg",
      "/images/products/tui-v3-20.jpg",
      "/images/products/tui-v3-21.jpg"
    ],
    "variants": [
      "Nâu - dây ngọc trai",
      "Đen - dây ngọc trai",
      "Hồng - dây ngọc trai",
      "Nâu - khóa da"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "HOT DEAL",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 4 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Lông Xù Đính Dây Ngọc Trai / Khóa Da. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 7,
    "name": "Clutch Đính Đá Lưới Ô Vuông Dây Xích",
    "slug": "tui-7",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 6200000,
    "regular_price": 7129999,
    "primary_image": "/images/products/tui-v3-22.jpg",
    "images": [
      "/images/products/tui-v3-22.jpg",
      "/images/products/tui-v3-23.jpg",
      "/images/products/tui-v3-24.jpg"
    ],
    "variants": [
      "Đỏ",
      "Bạc",
      "Vàng champagne"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Đính Đá Lưới Ô Vuông Dây Xích. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 8,
    "name": "Túi Hộp Hoa Kim Loại Đính Ngọc Trai (Bản Vàng / Bạc / Đen Viền Vàng)",
    "slug": "tui-8",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 12400000,
    "regular_price": 14259999,
    "primary_image": "/images/products/tui-v3-25.jpg",
    "images": [
      "/images/products/tui-v3-25.jpg",
      "/images/products/tui-v3-26.jpg",
      "/images/products/tui-v3-27.jpg"
    ],
    "variants": [
      "Vàng gold - 3 hoa",
      "Bạc - 3 hoa",
      "Đen viền vàng"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "BEST SELLER",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Hộp Hoa Kim Loại Đính Ngọc Trai (Bản Vàng / Bạc / Đen Viền Vàng). Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 9,
    "name": "Clutch Vỏ Sò Xếp Ly Satin",
    "slug": "tui-9",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 11800000,
    "regular_price": 13569999,
    "primary_image": "/images/products/tui-v3-28.jpg",
    "images": [
      "/images/products/tui-v3-28.jpg"
    ],
    "variants": [
      "Trắng kem"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 1 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Vỏ Sò Xếp Ly Satin. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 10,
    "name": "Túi Ngọc Trai Xếp Tầng Vòng Cung Khóa Ngọc Trai",
    "slug": "tui-10",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 4700000,
    "regular_price": 5405000,
    "primary_image": "/images/products/tui-v3-29.jpg",
    "images": [
      "/images/products/tui-v3-29.jpg",
      "/images/products/tui-v3-30.jpg",
      "/images/products/tui-v3-31.jpg"
    ],
    "variants": [
      "Trắng kem viền vàng",
      "Đen trắng",
      "Trắng bạc"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Ngọc Trai Xếp Tầng Vòng Cung Khóa Ngọc Trai. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 11,
    "name": "Túi Kim Tuyến Trơn Quai Kim Loại Đính Đá",
    "slug": "tui-11",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 10600000,
    "regular_price": 12189999,
    "primary_image": "/images/products/tui-v3-32.jpg",
    "images": [
      "/images/products/tui-v3-32.jpg",
      "/images/products/tui-v3-33.jpg",
      "/images/products/tui-v3-34.jpg",
      "/images/products/tui-v3-35.jpg"
    ],
    "variants": [
      "Đen",
      "Hồng",
      "Vàng champagne",
      "Bạc"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "BEST SELLER",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 4 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Kim Tuyến Trơn Quai Kim Loại Đính Đá. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 12,
    "name": "Clutch Nhung Chữ Nhật Đính Trâm Đá Giọt Nước Quai Ngọc Trai",
    "slug": "tui-12",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 5000000,
    "regular_price": 5750000,
    "primary_image": "/images/products/tui-v3-36.jpg",
    "images": [
      "/images/products/tui-v3-36.jpg",
      "/images/products/tui-v3-37.jpg"
    ],
    "variants": [
      "Đen",
      "Đỏ đô"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Nhung Chữ Nhật Đính Trâm Đá Giọt Nước Quai Ngọc Trai. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 13,
    "name": "Túi Xách Công Sở Thêu Hoa Sen Kèm Charm Lá",
    "slug": "tui-13",
    "category": "Túi Xách Da Cao Cấp",
    "category_slug": "tui-da-cao-cap",
    "price": 8800000,
    "regular_price": 10120000,
    "primary_image": "/images/products/tui-v3-38.jpg",
    "images": [
      "/images/products/tui-v3-38.jpg",
      "/images/products/tui-v3-39.jpg",
      "/images/products/tui-v3-40.jpg"
    ],
    "variants": [
      "Trắng kem",
      "Đen",
      "Đỏ đô"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Xách Công Sở Thêu Hoa Sen Kèm Charm Lá. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 14,
    "name": "Túi Xách Công Sở Dáng Đứng Phối Quai Kim Loại (Bản Da Đan & Khóa Kéo 2 Bên)",
    "slug": "tui-14",
    "category": "Túi Xách Da Cao Cấp",
    "category_slug": "tui-da-cao-cap",
    "price": 6200000,
    "regular_price": 7129999,
    "primary_image": "/images/products/tui-v3-41.jpg",
    "images": [
      "/images/products/tui-v3-41.jpg",
      "/images/products/tui-v3-42.jpg",
      "/images/products/tui-v3-43.jpg",
      "/images/products/tui-v3-44.jpg",
      "/images/products/tui-v3-45.jpg"
    ],
    "variants": [
      "Nâu đậm - da đan chữ Tematoz",
      "Nâu cà phê - khóa kéo 2 bên",
      "Đen - khóa kéo 2 bên",
      "Trắng kem - khóa kéo 2 bên",
      "Nâu bò - khóa kéo 2 bên"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 5 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Xách Công Sở Dáng Đứng Phối Quai Kim Loại (Bản Da Đan & Khóa Kéo 2 Bên). Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 15,
    "name": "Túi Lụa Thắt Nơ Lớn Quai Tròn Kim Loại",
    "slug": "tui-15",
    "category": "Túi Thiết Kế & Hoa Voan",
    "category_slug": "tui-thiet-ke",
    "price": 6900000,
    "regular_price": 7934999,
    "primary_image": "/images/products/tui-v3-46.jpg",
    "images": [
      "/images/products/tui-v3-46.jpg",
      "/images/products/tui-v3-47.jpg",
      "/images/products/tui-v3-48.jpg",
      "/images/products/tui-v3-49.jpg"
    ],
    "variants": [
      "Trắng",
      "Bạc",
      "Be",
      "Đen"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 4 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Lụa Thắt Nơ Lớn Quai Tròn Kim Loại. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 16,
    "name": "Túi Xách Công Sở Phối Màu Thắt Nơ Gắn Trâm",
    "slug": "tui-16",
    "category": "Túi Xách Da Cao Cấp",
    "category_slug": "tui-da-cao-cap",
    "price": 4200000,
    "regular_price": 4830000,
    "primary_image": "/images/products/tui-v3-50.jpg",
    "images": [
      "/images/products/tui-v3-50.jpg",
      "/images/products/tui-v3-51.jpg",
      "/images/products/tui-v3-52.jpg",
      "/images/products/tui-v3-53.jpg",
      "/images/products/tui-v3-54.jpg"
    ],
    "variants": [
      "Đen phối trắng",
      "Kem phối đen",
      "Nâu cam",
      "Đỏ phối trắng",
      "Xám phối trắng"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "HOT DEAL",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 5 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Xách Công Sở Phối Màu Thắt Nơ Gắn Trâm. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 17,
    "name": "Túi Xách Công Sở Chần Trám Herly Có Túi Hộp Nhỏ",
    "slug": "tui-17",
    "category": "Túi Xách Da Cao Cấp",
    "category_slug": "tui-da-cao-cap",
    "price": 7300000,
    "regular_price": 8395000,
    "primary_image": "/images/products/tui-v3-55.jpg",
    "images": [
      "/images/products/tui-v3-55.jpg",
      "/images/products/tui-v3-56.jpg",
      "/images/products/tui-v3-57.jpg"
    ],
    "variants": [
      "Nâu đậm",
      "Đen phối trắng",
      "Đen tuyền"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Xách Công Sở Chần Trám Herly Có Túi Hộp Nhỏ. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 18,
    "name": "Clutch Chữ Nhật Đính Đá Tia Mặt Trời Quai Tròn",
    "slug": "tui-18",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 5600000,
    "regular_price": 6439999,
    "primary_image": "/images/products/tui-v3-58.jpg",
    "images": [
      "/images/products/tui-v3-58.jpg",
      "/images/products/tui-v3-59.jpg",
      "/images/products/tui-v3-87.jpg",
      "/images/products/tui-v3-88.jpg",
      "/images/products/tui-v3-89.jpg"
    ],
    "variants": [
      "Bạc - bản 1",
      "Đen ánh bạc - bản 1",
      "Vàng - bản 2",
      "Đen bạc - bản 2",
      "Bạc - bản 2"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 5 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Chữ Nhật Đính Đá Tia Mặt Trời Quai Tròn. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 19,
    "name": "Clutch Nhung Dáng Bầu Đính Trâm Đá Giọt Nước",
    "slug": "tui-19",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 14500000,
    "regular_price": 16674999,
    "primary_image": "/images/products/tui-v3-60.jpg",
    "images": [
      "/images/products/tui-v3-60.jpg",
      "/images/products/tui-v3-61.jpg"
    ],
    "variants": [
      "Xanh navy - quai ngọc trai",
      "Đen - dây xích vàng"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Nhung Dáng Bầu Đính Trâm Đá Giọt Nước. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 20,
    "name": "Túi Vỏ Sò Đính Full Ngọc Trai Nhụy Hoa Đá",
    "slug": "tui-20",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 8000000,
    "regular_price": 9200000,
    "primary_image": "/images/products/tui-v3-62.jpg",
    "images": [
      "/images/products/tui-v3-62.jpg",
      "/images/products/tui-v3-63.jpg"
    ],
    "variants": [
      "Trắng ngọc trai",
      "Đen ngọc trai"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Vỏ Sò Đính Full Ngọc Trai Nhụy Hoa Đá. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 21,
    "name": "Túi Nhung Chấm Bi Đính Đá Khung Đồng Cổ Điển",
    "slug": "tui-21",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 13500000,
    "regular_price": 15524999,
    "primary_image": "/images/products/tui-v3-64.jpg",
    "images": [
      "/images/products/tui-v3-64.jpg",
      "/images/products/tui-v3-65.jpg",
      "/images/products/tui-v3-66.jpg"
    ],
    "variants": [
      "Nâu sẫm",
      "Hồng đất",
      "Đỏ rượu vang"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Nhung Chấm Bi Đính Đá Khung Đồng Cổ Điển. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 22,
    "name": "Túi Hộp Hoa Kim Loại Đính Đá Lượn Sóng Góc Túi",
    "slug": "tui-22",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 18100000,
    "regular_price": 20815000,
    "primary_image": "/images/products/tui-v3-67.jpg",
    "images": [
      "/images/products/tui-v3-67.jpg",
      "/images/products/tui-v3-68.jpg",
      "/images/products/tui-v3-69.jpg"
    ],
    "variants": [
      "Bạc",
      "Vàng gold",
      "Đen viền vàng"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "BEST SELLER",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Hộp Hoa Kim Loại Đính Đá Lượn Sóng Góc Túi. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 23,
    "name": "Clutch Bầu Dục Đính Đá Hình Chim Công Xòe Đuôi",
    "slug": "tui-23",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 16400000,
    "regular_price": 18860000,
    "primary_image": "/images/products/tui-v3-70.jpg",
    "images": [
      "/images/products/tui-v3-70.jpg",
      "/images/products/tui-v3-71.jpg"
    ],
    "variants": [
      "Xanh lục bảo",
      "Vàng đa sắc"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Bầu Dục Đính Đá Hình Chim Công Xòe Đuôi. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 24,
    "name": "Túi Cói Đan Phối Da Quai Tròn Kim Loại Tua Rua",
    "slug": "tui-24",
    "category": "Túi Thiết Kế & Hoa Voan",
    "category_slug": "tui-thiet-ke",
    "price": 10900000,
    "regular_price": 12534999,
    "primary_image": "/images/products/tui-v3-72.jpg",
    "images": [
      "/images/products/tui-v3-72.jpg",
      "/images/products/tui-v3-73.jpg"
    ],
    "variants": [
      "Trắng kem",
      "Be vàng"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 2 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Cói Đan Phối Da Quai Tròn Kim Loại Tua Rua. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 25,
    "name": "Túi Xách Công Sở Ghép Mảng Vân Da Cá Sấu Ánh Kim",
    "slug": "tui-25",
    "category": "Túi Xách Da Cao Cấp",
    "category_slug": "tui-da-cao-cap",
    "price": 8500000,
    "regular_price": 9775000,
    "primary_image": "/images/products/tui-v3-74.jpg",
    "images": [
      "/images/products/tui-v3-74.jpg",
      "/images/products/tui-v3-75.jpg",
      "/images/products/tui-v3-76.jpg",
      "/images/products/tui-v3-77.jpg",
      "/images/products/tui-v3-78.jpg"
    ],
    "variants": [
      "Xám",
      "Đen",
      "Đỏ",
      "Kem hồng",
      "Trắng"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 5 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Xách Công Sở Ghép Mảng Vân Da Cá Sấu Ánh Kim. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 26,
    "name": "Túi Xách Công Sở Vân Da Trăn Đính Nơ Ren Ngọc Trai",
    "slug": "tui-26",
    "category": "Túi Xách Da Cao Cấp",
    "category_slug": "tui-da-cao-cap",
    "price": 8800000,
    "regular_price": 10120000,
    "primary_image": "/images/products/tui-v3-79.jpg",
    "images": [
      "/images/products/tui-v3-79.jpg",
      "/images/products/tui-v3-80.jpg",
      "/images/products/tui-v3-81.jpg",
      "/images/products/tui-v3-82.jpg"
    ],
    "variants": [
      "Đen trắng",
      "Trắng đen",
      "Kem nâu",
      "Nâu đậm"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 4 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Túi Xách Công Sở Vân Da Trăn Đính Nơ Ren Ngọc Trai. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 27,
    "name": "Clutch Satin Đính 3 Hoa Hồng 3D Quai Kim Loại Uốn",
    "slug": "tui-27",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 4200000,
    "regular_price": 4830000,
    "primary_image": "/images/products/tui-v3-83.jpg",
    "images": [
      "/images/products/tui-v3-83.jpg",
      "/images/products/tui-v3-84.jpg",
      "/images/products/tui-v3-85.jpg",
      "/images/products/tui-v3-86.jpg"
    ],
    "variants": [
      "Hồng - 3 hoa",
      "Trắng - 3 hoa",
      "Kem - 3 hoa",
      "Xám bạc - 3 hoa"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 4 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Satin Đính 3 Hoa Hồng 3D Quai Kim Loại Uốn. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 28,
    "name": "Clutch Kim Tuyến Xếp Ly Quai Oval",
    "slug": "tui-28",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 4200000,
    "regular_price": 4830000,
    "primary_image": "/images/products/tui-v3-90.jpg",
    "images": [
      "/images/products/tui-v3-90.jpg",
      "/images/products/tui-v3-91.jpg",
      "/images/products/tui-v3-92.jpg"
    ],
    "variants": [
      "Đen - xếp ly quai oval",
      "Bạc - xếp ly quai oval",
      "Vàng hồng - xếp ly quai oval"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "LUXURY",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 3 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Kim Tuyến Xếp Ly Quai Oval. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  },
  {
    "id": 29,
    "name": "Clutch Tròn Đính Đá Quai Tròn Kim Loại Vàng Hồng",
    "slug": "tui-29",
    "category": "Túi Dạ Hội & Cốp Tiệc",
    "category_slug": "tui-da-hoi",
    "price": 10100000,
    "regular_price": 11615000,
    "primary_image": "/images/products/tui-v3-93.jpg",
    "images": [
      "/images/products/tui-v3-93.jpg"
    ],
    "variants": [
      "Vàng hồng - tròn đính đá"
    ],
    "collection": "Bộ Sưu Tập Thúy Shop Luxury",
    "badge": "HOT DEAL",
    "short_description": "Thiết kế cao cấp trong bộ sưu tập thời thượng của Thúy Shop với 1 tùy chọn màu sắc và kiểu dáng tôn vinh nét đẹp quý phái.",
    "description": "Sản phẩm Clutch Tròn Đính Đá Quai Tròn Kim Loại Vàng Hồng. Chế tác thủ công tinh xảo, chất liệu cao cấp bền đẹp, quai xách và phụ kiện sang trọng. Thích hợp cho dự tiệc, dạ hội, sự kiện và phong cách thời thượng.",
    "is_featured": 1,
    "in_stock": 1,
    "allow_embroidery": 1
  }
];

function seed() {
  console.log("Seeding 29 bag models in exact sequential order 1 -> 29...");
  
  // Clear existing products
  db.prepare("DELETE FROM products").run();
  
  const insert = db.prepare(`
    INSERT INTO products (
      id, name, slug, category, category_slug, price, regular_price,
      primary_image, images, collection, badge, short_description, description,
      is_featured, in_stock, allow_embroidery
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?
    )
  `);
  
  db.exec("BEGIN TRANSACTION");
  try {
    for (const p of products) {
      insert.run(
        p.id,
        p.name,
        p.slug,
        p.category,
        p.category_slug,
        p.price,
        p.regular_price,
        p.primary_image,
        JSON.stringify(p.images),
        p.collection,
        p.badge,
        p.short_description,
        p.description,
        p.is_featured,
        p.in_stock,
        p.allow_embroidery
      );
    }
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  console.log(`Successfully seeded ${products.length} products in order 1 -> 29!`);
}

seed();
