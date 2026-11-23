# Mira Tuixach — Hệ Thống Web Bán Hàng Cốp Da & Túi Xách Thêu Tên Thủ Công

Dự án được xây dựng và clone giao diện chuẩn từ [miraemb.com](https://miraemb.com/) (MIRA.EMB – Embroidery Giftshop), phát triển theo kiến trúc tách biệt **Frontend** và **Backend** hoàn chỉnh, tích hợp hệ thống lưu trữ và quản lý thông tin khách hàng, giỏ hàng, tùy biến khắc tên nghệ thuật và tra cứu đơn hàng thời gian thực.

---

## 🏗️ Kiến Trúc Hệ Thống (Architecture)

```
d:\Pj\Tuixach/
├── frontend/               # Next.js 16 (Turbopack) + React 19 + Tailwind CSS v4 + shadcn/ui
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx         # Root layout + Fonts + CartProvider + Header + Footer
│   │   │   ├── globals.css        # Mira Design Tokens (Màu nâu #633917, kem #FAF7F2)
│   │   │   ├── page.tsx           # Trang chủ clone 1:1 từ miraemb.com
│   │   │   ├── products/          # Danh mục sản phẩm, bộ lọc, tìm kiếm & sắp xếp
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/page.tsx  # Chi tiết sản phẩm với Live Preview khắc tên
│   │   │   ├── checkout/page.tsx  # Trang thanh toán & Form thu thập thông tin khách hàng
│   │   │   ├── order-success/     # Thông báo đặt hàng thành công + Mã đơn hàng
│   │   │   ├── tracking/page.tsx  # Tra cứu tiến độ đơn hàng (theo mã đơn hoặc SĐT)
│   │   │   └── admin/page.tsx     # Dashboard Quản trị Khách hàng & Đơn hàng
│   │   ├── components/
│   │   │   └── mira/              # Navbar, HeroSection, ProductCard, Showcase, Feedback, Footer, CartDrawer...
│   │   ├── context/               # CartContext (quản lý giỏ hàng, lưu localStorage)
│   │   └── lib/                   # api.ts (REST client kết nối Backend)
│   └── public/images/mira/        # Logo SVG, ảnh sản phẩm và feedback được trích xuất từ miraemb.com
│
├── backend/                # REST API Node.js (Express + SQLite CSDL chuẩn)
│   ├── data/
│   │   └── tuixach.db      # Cơ sở dữ liệu SQLite lưu trữ khách hàng, đơn hàng, sản phẩm
│   ├── src/
│   │   ├── db.js           # Khởi tạo bảng: customers, orders, order_items, products
│   │   ├── seed.js         # Khởi tạo dữ liệu mẫu và toàn bộ sản phẩm thật từ Mira
│   │   └── server.js       # REST API endpoints (Products, Orders, Customers, Tracking, Stats)
│   └── package.json
│
└── README.md
```

---

## 🌟 Điểm Nổi Bật Về Giao Diện & Tính Năng

### 1. Frontend (Giao diện chuẩn từ miraemb.com)
- **Top Notice Bar**: Thông báo miễn phí vận chuyển toàn quốc cho đơn từ 1.000.000đ và tặng khắc tên miễn phí.
- **Header & Mobile Drawer**: Logo MIRA.EMB, thanh điều hướng sang trọng, biểu tượng giỏ hàng với reactive badge count và menu kéo ngang trên điện thoại.
- **Hero Banner**: Bố cục lifestyle photography, slogan *"Túi Makeup & Cốp Da Thêu Tên ೀ"*, nút kêu gọi *"Bắt đầu thiết kế"*.
- **Dual-Pane Product Cards**: Khung hiển thị phong cách tạp chí thời trang, ảnh mẫu bên trái kết hợp carousel thumbnail ảnh chụp các góc độ bên phải, nhãn Best Seller, Season Special.
- **Cá nhân hóa Live Preview**: Khách hàng nhập tên muốn thêu/khắc (VD: *"Thu Trang ೀ"*), hệ thống hiển thị trực quan bản xem trước ngay trên cốp da.
- **Showcase & Feedback Section**: Quy trình thủ công của nghệ nhân may và 4 phản hồi thực tế từ khách hàng thân thiết.
- **Slide-over Cart Drawer**: Giỏ hàng trượt từ cạnh phải, thanh đo tiến trình nhận Freeship, chỉnh sửa số lượng và xem lại chữ khắc tên.

### 2. Backend & Quản Lý Thông Tin Khách Hàng (Customer Management)
- **Bảng `customers`**: Lưu họ tên, số điện thoại (unique key), email, địa chỉ nhận hàng, thành phố, tổng chi tiêu (`total_spent`), số lần đặt hàng (`orders_count`), ngày đăng ký.
- **Tự động liên kết**: Mỗi khi khách đặt hàng mới qua form checkout, backend tự động kiểm tra số điện thoại:
  - Nếu là khách hàng mới: Tạo hồ sơ khách hàng mới.
  - Nếu là khách hàng cũ: Cập nhật địa chỉ mới nhất, cộng dồn tổng tiền đã mua và tăng số lượng đơn.
- **Bảng `orders` & `order_items`**: Mã đơn hàng sinh tự động dạng `MIRA-XXXXXX`, lưu chi tiết từng sản phẩm, màu sắc, chữ khắc riêng, phương thức thanh toán (COD, VietQR, VNPAY) và trạng thái đơn hàng.
- **Trang Quản trị Admin (`/admin`)**:
  - Xem thống kê tổng quan (Tổng số khách hàng, tổng doanh thu, tổng số đơn, đơn chờ xử lý).
  - Bảng danh sách khách hàng: tìm kiếm nhanh theo tên hoặc SĐT, xem tổng tiền chi tiêu.
  - Bảng quản lý đơn hàng: cập nhật trạng thái đơn (Chờ xác nhận ➔ Đang khắc tên ➔ Đang giao ➔ Hoàn thành).
- **Trang Tra cứu đơn hàng (`/tracking`)**: Khách hàng chỉ cần nhập Số điện thoại hoặc Mã đơn hàng để kiểm tra tiến độ giao hàng và nội dung chữ đã khắc.

---

## 🚀 Hướng Dẫn Khởi Động Dự Án

### Yêu Cầu Môi Trường
- **Node.js**: Phiên bản 20+ (Khuyên dùng v24.17.0 đã kiểm tra)
- **NPM**: 10+

### Bước 1: Khởi động Backend
Mở một cửa sổ dòng lệnh (Terminal 1):
```bash
cd d:\Pj\Tuixach\backend
npm start
```
> Server backend sẽ chạy tại: `http://localhost:5000`  
> REST API endpoint: `http://localhost:5000/api`

### Bước 2: Khởi động Frontend
Mở một cửa sổ dòng lệnh khác (Terminal 2):
```bash
cd d:\Pj\Tuixach\frontend
npx next dev -p 3001
# Hoặc chạy bản build tối ưu:
# npx next start -p 3001
```
> Giao diện web mua sắm sẽ sẵn sàng tại: `http://localhost:3001`

---

## 📌 Các Đường Dẫn Chính

- **Trang chủ (Homepage)**: `http://localhost:3001/`
- **Danh mục sản phẩm**: `http://localhost:3001/products`
- **Chi tiết sản phẩm & Thêu tên**: `http://localhost:3001/products/147975`
- **Thanh toán & Nhập thông tin**: `http://localhost:3001/checkout`
- **Tra cứu đơn hàng khách hàng**: `http://localhost:3001/tracking`
- **Trang Quản trị Khách hàng (Admin)**: `http://localhost:3001/admin`
- **Backend API Health Check**: `http://localhost:5000/api/health`
- **API Danh sách Khách hàng**: `http://localhost:5000/api/customers`
