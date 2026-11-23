# Thúy Shop — Hệ Thống Web Bán Hàng Túi Xách Da & Cốp Dạ Hội Cao Cấp

Dự án được xây dựng và clone giao diện sang trọng từ [miraemb.com](https://miraemb.com/) với nhận diện thương hiệu độc quyền **Thúy SHOP - TÚI XÁCH CAO CẤP**, phát triển theo kiến trúc tách biệt **Frontend** và **Backend** hoàn chỉnh, tích hợp hệ thống lưu trữ và quản lý thông tin khách hàng, giỏ hàng, tra cứu đơn hàng thời gian thực và quản trị admin.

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
│   └── public/images/
│       ├── mira/                  # Logo SVG, icon trích xuất từ miraemb.com
│       └── products/              # 50 ảnh túi xách của khách hàng (đã crop chuẩn tỉ lệ 1:1, không mất chi tiết)
│
├── backend/                # REST API Node.js (Express + SQLite CSDL chuẩn)
│   ├── data/
│   │   └── tuixach.db      # Cơ sở dữ liệu SQLite lưu trữ khách hàng, đơn hàng, sản phẩm
│   ├── src/
│   │   ├── db.js           # Khởi tạo bảng: customers, orders, order_items, products
│   │   ├── seed.js         # Khởi tạo dữ liệu gốc
│   │   ├── seed_user_products.js # Script nạp 29 mẫu túi của khách hàng kèm bảng giá chính xác
│   │   └── server.js       # REST API endpoints (Products, Orders, Customers, Tracking, Stats)
│   └── package.json
│
├── scripts/
│   └── process_images.py   # Script trích xuất và crop ảnh túi xách từ docx (loại bỏ viền đen/UI điện thoại)
└── README.md
```

---

## 👜 Danh Mục 27 Mẫu Túi & Bảng Giá Của Bạn

Toàn bộ ảnh túi cũ đã được thay thế 100% bằng bộ ảnh sản phẩm thực tế của bạn, được cắt xén chuẩn xác từng pixel (loại bỏ thanh thông báo và viền đen điện thoại, giữ trọn vẹn quai xách, dây xích và khóa kim loại):

| STT | Tên Sản Phẩm | Giá Niêm Yết | Ảnh Sản Phẩm Chính & Phụ |
|:---:|:---|:---:|:---|
| **Túi 1** | Túi Xách Da Cao Cấp - Mẫu 1 | **3.000.000 ₫** | `tui-1.jpg`, `tui-2.jpg` |
| **Túi 2** | Túi Cầm Tay Quý Phái - Mẫu 2 | **2.500.000 ₫** | `tui-3.jpg` |
| **Túi 3** | Túi Da Thủ Công Sang Trọng - Mẫu 3 | **11.700.000 ₫** | `tui-4.jpg` |
| **Túi 4** | Túi Đeo Chéo Nữ Thời Thượng - Mẫu 4 | **2.300.000 ₫** | `tui-5.jpg` |
| **Túi 5** | Cốp Da Mini Thêu Nghệ Thuật - Mẫu 5 | **2.000.000 ₫** | `tui-6.jpg` |
| **Túi 6** | Túi Da Họa Tiết Độc Bản - Mẫu 6 | **4.100.000 ₫** | `tui-7.jpg` |
| **Túi 7** | Túi Xách Nữ Thanh Lịch - Mẫu 7 | **6.200.000 ₫** | `tui-8.jpg` |
| **Túi 8** | Túi Da Thượng Hạng Signature - Mẫu 8 | **12.400.000 ₫** | `tui-9.jpg`, `tui-10.jpg` |
| **Túi 9** | Túi Cầm Tay Dạ Hội Cao Cấp - Mẫu 9 | **11.800.000 ₫** | `tui-11.jpg` |
| **Túi 10** | Túi Xách Da Hàng Ngày - Mẫu 10 | **4.700.000 ₫** | `tui-12.jpg` |
| **Túi 11** | Túi Da Bò Thật Thủ Công - Mẫu 11 | **10.600.000 ₫** | `tui-13.jpg`, `tui-14.jpg` |
| **Túi 12** | Túi Đeo Vai Phom Cứng - Mẫu 12 | **5.000.000 ₫** | `tui-15.jpg`, `tui-16.jpg` |
| **Túi 13** | Túi Xách Nữ Khóa Mạ Vàng - Mẫu 13 | **8.800.000 ₫** | `tui-17.jpg`, `tui-18.jpg` |
| **Túi 14** | Túi Xách Da Mềm Tối Giản - Mẫu 14 | **6.200.000 ₫** | `tui-19.jpg` |
| **Túi 15** | Túi Xách Đeo Chéo Đa Năng - Mẫu 15 | **6.900.000 ₫** | `tui-20.jpg` |
| **Túi 16** | Túi Da Công Sở Hiện Đại - Mẫu 16 | **4.200.000 ₫** | `tui-21.jpg` |
| **Túi 17** | Túi Xách Nữ Phối Khóa Sang Trọng - Mẫu 17 | **7.300.000 ₫** | `tui-22.jpg`, `tui-23.jpg`, `tui-24.jpg` |
| **Túi 18** | Túi Cầm Tay Da Mịn - Mẫu 18 | **5.600.000 ₫** | `tui-25.jpg` |
| **Túi 19** | Túi Xách Da Quý Tộc - Mẫu 19 | **14.500.000 ₫** | `tui-26.jpg`, `tui-27.jpg` |
| **Túi 20** | Túi Xách Da Cổ Điển - Mẫu 20 | **8.000.000 ₫** | `tui-28.jpg` |
| **Túi 21** | Túi Xách Nữ Đính Đá Hoàng Gia - Mẫu 21 | **13.500.000 ₫** | `tui-29.jpg`, `tui-30.jpg` |
| **Túi 22** | Tuyệt Phẩm Túi Da Thủ Công - Mẫu 22 | **18.100.000 ₫** | `tui-31.jpg`, `tui-32.jpg`, `tui-33.jpg` |
| **Túi 23** | Túi Xách Da Cao Cấp Giới Hạn - Mẫu 23 | **16.400.000 ₫** | `tui-34.jpg`, `tui-35.jpg` |
| **Túi 24** | Túi Da Quai Xách Sang Trọng - Mẫu 24 | **10.900.000 ₫** | `tui-36.jpg`, `tui-37.jpg` |
| **Túi 25** | Túi Xách Thời Trang Cao Cấp - Mẫu 25 | **8.500.000 ₫** | `tui-38.jpg`, `tui-39.jpg` |
| **Túi 26** | Túi Cốp Da Thêu Nghệ Thuật - Mẫu 26 | **8.800.000 ₫** | `tui-40.jpg`, `tui-41.jpg` |
| **Túi 29** | Túi Xách Hoàng Gia Phiên Bản Giới Hạn - Mẫu 29 | **10.100.000 ₫** | `tui-50.jpg` |

> 🎨 **Xử lý hiển thị ảnh chống cắt mất chi tiết:** Tất cả hình ảnh trong thẻ sản phẩm và chi tiết đều sử dụng quy tắc hiển thị `object-contain` trên nền kem trang nhã `#FAF7F2`, đi kèm tỷ lệ khung hình chuẩn 1:1, đảm bảo toàn bộ quai xách dài, dây đeo kim loại, phụ kiện đính kèm đều hiển thị trọn vẹn, không bị phóng to làm mất góc hay che lấp bất kỳ chi tiết nào.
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
