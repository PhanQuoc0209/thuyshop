const db = require('./db');
const fs = require('node:fs');
const path = require('node:path');

function seedDatabase() {
  console.log('--- Seeding Database ---');

  // Check if products already exist
  const existingCount = db.prepare('SELECT COUNT(*) as count FROM products').get().count;
  if (existingCount > 0) {
    console.log(`Database already has ${existingCount} products.`);
  } else {
    // Read products.json from workspace
    const productsJsonPath = path.resolve(__dirname, '../../products.json');
    let rawProducts = [];
    if (fs.existsSync(productsJsonPath)) {
      rawProducts = JSON.parse(fs.readFileSync(productsJsonPath, 'utf-8'));
    }

    const insertProduct = db.prepare(`
      INSERT INTO products (
        id, name, slug, price, regular_price, category, category_slug,
        primary_image, images, collection, short_description, description,
        is_featured, in_stock, allow_embroidery, badge
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const fallbackProducts = [
      {
        id: 147975,
        name: "Leather Vanity Case size M Premium – Cốp da khắc tên",
        slug: "leather-vanity-case-size-m-premium",
        price: 680000,
        regular_price: 680000,
        category: "Túi cốp da",
        category_slug: "tui-cop-da",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-1-1.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-1-1.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/11-768x768.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/10-768x768.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/9-768x768.png"
        ]),
        collection: "Premium Collection",
        short_description: "Cốp da cao cấp sang trọng, tích hợp gương soi và ngăn đựng cọ mỹ phẩm chuyên biệt. Hỗ trợ khắc tên kim loại cá nhân hóa theo yêu cầu.",
        description: "Chất liệu da PU cao cấp chống thấm nước, khóa kéo mạ vàng bền đẹp, viền may thủ công tinh xảo.",
        is_featured: 1,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "Best Seller"
      },
      {
        id: 146422,
        name: "Leather Vanity Case size Large – Cốp da 2 tầng khắc tên",
        slug: "leather-vanity-case-size-large-cop-da-2-tang",
        price: 980000,
        regular_price: 980000,
        category: "Túi cốp da",
        category_slug: "tui-cop-da",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-4.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-4.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/18-1-768x768.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/20-768x768.png"
        ]),
        collection: "Exclusive Series",
        short_description: "Dung tích lớn thiết kế 2 tầng tách biệt đồ ướt/khô. Khắc tên laser sắc sảo tặng kèm tag hành lý.",
        description: "Thiết kế dành cho chuyên gia makeup và những chuyến công tác/du lịch dài ngày.",
        is_featured: 1,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "Hot"
      },
      {
        id: 107053,
        name: "Bowtie Fluffy Pouch – Túi lông thắt nơ",
        slug: "bowtie-fluffy-pouch",
        price: 195000,
        regular_price: 250000,
        category: "Túi lông",
        category_slug: "tui-long",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/03/chot-M-1.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/03/chot-M-1.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/03/155-768x768.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/03/156-768x768.png"
        ]),
        collection: "Collection 1",
        short_description: "Túi bông mềm mịn kèm nơ xinh xắn, phối charm kim loại và thêu tên chữ nổi vintage.",
        description: "Chất liệu lông cừu nhân tạo mềm mại, lớp lót phi bóng cao cấp bảo vệ mỹ phẩm tuyệt đối.",
        is_featured: 1,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "Trendy"
      },
      {
        id: 5978,
        name: "Leather Vanity Bag – Mini – Túi cốp da thêu tên",
        slug: "leather-vanity-bag-mini",
        price: 470000,
        regular_price: 470000,
        category: "Túi cốp da",
        category_slug: "tui-cop-da",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/10/chot-S.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/10/chot-S.png",
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/10/102-768x768.png"
        ]),
        collection: "Collection 3",
        short_description: "Dáng túi cốp mini cầm tay nhỏ gọn, quai xách bọc da êm ái, thêu chữ thủ công theo bảng màu pastel.",
        description: "Phù hợp mang hàng ngày, đựng vừa điện thoại, son, phấn phủ và chìa khóa.",
        is_featured: 1,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "New"
      },
      {
        id: 5852,
        name: "Khăn len mềm mịn cao cấp thêu tên",
        slug: "khan-len",
        price: 219000,
        regular_price: 219000,
        category: "Khăn len",
        category_slug: "khan-len",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/10/LCK-post-khan-theu-1-scaled.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/10/LCK-post-khan-theu-1-scaled.png"
        ]),
        collection: "Season Special",
        short_description: "Khăn len sợi dệt cashmere mềm mịn giữ ấm hoàn hảo, bảng màu 18 sắc độ kèm thêu tên góc khăn.",
        description: "Món quà ấm áp cho mùa thu đông với họa tiết và chữ thêu thủ công tinh tế.",
        is_featured: 0,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "Winter Special"
      },
      {
        id: 751,
        name: "Leather Vanity Case – Cốp da thêu tên Classic",
        slug: "leather-vanity-case-classic",
        price: 530000,
        regular_price: 530000,
        category: "Túi cốp da",
        category_slug: "tui-cop-da",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/09/chot-M.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/09/chot-M.png"
        ]),
        collection: "Collection 3",
        short_description: "Mẫu cốp da nguyên bản được yêu thích nhất của Mira. Form đứng chuẩn chỉ, quai da chắc chắn.",
        description: "Da nhân tạo vân hạt mờ chống trầy xước, khóa kéo 2 chiều kim loại mạ tĩnh điện sáng bóng.",
        is_featured: 1,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "Classic"
      },
      {
        id: 747,
        name: "Túi dạ Tweed – Pouch thêu chữ nghệ thuật",
        slug: "tui-da-tweed-pouch",
        price: 195000,
        regular_price: 195000,
        category: "Túi dạ Tweed",
        category_slug: "tui-da-tweed",
        primary_image: "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/09/Mira-Post-21.png",
        images: JSON.stringify([
          "https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2025/09/Mira-Post-21.png"
        ]),
        collection: "Collection 2",
        short_description: "Chất liệu dạ tweed dệt kim tuyến thanh lịch, phong cách tiểu thư cổ điển phong cách Pháp.",
        description: "Sợi dạ đan xen sắc màu trang nhã, khóa kéo đồng mượt mà.",
        is_featured: 1,
        in_stock: 1,
        allow_embroidery: 1,
        badge: "Popular"
      }
    ];

    const productsToInsert = rawProducts.length > 0 ? rawProducts.map((p, idx) => {
      const priceVal = parseInt(p.prices?.price || '0', 10) || 500000;
      const regPriceVal = parseInt(p.prices?.regular_price || '0', 10) || priceVal;
      const cat = (p.categories && p.categories[0]?.name) || 'Túi cốp da';
      const catSlug = (p.categories && p.categories[0]?.slug) || 'tui-cop-da';
      const cleanName = (p.name || '').replace(/&#8211;/g, '–').replace(/&amp;/g, '&');
      const imgList = (p.images || []).map(i => i.src);
      const primImg = imgList[0] || 'https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-1-1.png';

      return {
        id: p.id || (1000 + idx),
        name: cleanName,
        slug: p.slug || `product-${p.id}`,
        price: priceVal,
        regular_price: regPriceVal,
        category: cat,
        category_slug: catSlug,
        primary_image: primImg,
        images: JSON.stringify(imgList.length ? imgList : [primImg]),
        collection: `Collection ${(idx % 3) + 1}`,
        short_description: (p.short_description || '').replace(/<[^>]+>/g, '').trim() || 'Sản phẩm thủ công thêu khắc tên cá nhân hóa theo yêu cầu khách hàng.',
        description: (p.description || '').replace(/<[^>]+>/g, '').trim() || 'Chất liệu cao cấp, đường may tỉ mỉ, độ bền cao.',
        is_featured: idx < 6 ? 1 : 0,
        in_stock: 1,
        allow_embroidery: 1,
        badge: idx === 0 ? 'Best Seller' : idx === 1 ? 'Hot' : idx === 2 ? 'Trendy' : null
      };
    }) : fallbackProducts;

    for (const p of productsToInsert) {
      insertProduct.run(
        p.id, p.name, p.slug, p.price, p.regular_price, p.category, p.category_slug,
        p.primary_image, p.images, p.collection, p.short_description, p.description,
        p.is_featured, p.in_stock, p.allow_embroidery, p.badge
      );
    }
    console.log(`Successfully seeded ${productsToInsert.length} products.`);
  }

  // Seed initial sample customer and order if empty
  const customerCount = db.prepare('SELECT COUNT(*) as count FROM customers').get().count;
  if (customerCount === 0) {
    console.log('Seeding demo customers and orders...');
    const insertCustomer = db.prepare(`
      INSERT INTO customers (name, phone, email, address, city, notes, total_spent, orders_count)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const cust1 = insertCustomer.run(
      'Nguyễn Thu Trang',
      '0988123456',
      'thutrang@gmail.com',
      'Tòa Landmark 81, 720A Điện Biên Phủ, Phường 22, Bình Thạnh',
      'TP. Hồ Chí Minh',
      'Khách VIP đặt làm quà tặng sinh nhật',
      1360000,
      2
    );

    const cust2 = insertCustomer.run(
      'Trần Hải Yến',
      '0912987654',
      'haiyen.tran@gmail.com',
      'Số 18 Lý Thường Kiệt, Hoàn Kiếm',
      'Hà Nội',
      'Yêu cầu thêu chỉ vàng kim',
      680000,
      1
    );

    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_code, customer_id, customer_name, customer_phone, customer_email,
        shipping_address, city, subtotal, shipping_fee, total_amount,
        payment_method, payment_status, order_status, custom_embroidery_note, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const insertItem = db.prepare(`
      INSERT INTO order_items (
        order_id, product_id, product_name, variant, custom_text,
        quantity, unit_price, total_price, image_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    // Order 1
    const ord1 = insertOrder.run(
      'MIRA-882910',
      cust1.lastInsertRowid,
      'Nguyễn Thu Trang',
      '0988123456',
      'thutrang@gmail.com',
      'Tòa Landmark 81, 720A Điện Biên Phủ, Phường 22, Bình Thạnh',
      'TP. Hồ Chí Minh',
      680000,
      30000,
      710000,
      'cod',
      'pending',
      'embroidery_in_progress',
      'Khắc tên: "Thu Trang ೀ" phông chữ Citadel Script',
      'Giao giờ hành chính'
    );

    insertItem.run(
      ord1.lastInsertRowid,
      147975,
      'Leather Vanity Case size M Premium – Cốp da khắc tên',
      'Màu Nâu Tây',
      'Thu Trang ೀ',
      1,
      680000,
      680000,
      'https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-1-1.png'
    );

    // Order 2
    const ord2 = insertOrder.run(
      'MIRA-934152',
      cust2.lastInsertRowid,
      'Trần Hải Yến',
      '0912987654',
      'haiyen.tran@gmail.com',
      'Số 18 Lý Thường Kiệt, Hoàn Kiếm',
      'Hà Nội',
      680000,
      30000,
      710000,
      'vnpay',
      'paid',
      'shipping',
      'Khắc tên: "Hai Yen 1998"',
      'Đã thanh toán qua VNPay'
    );

    insertItem.run(
      ord2.lastInsertRowid,
      147975,
      'Leather Vanity Case size M Premium – Cốp da khắc tên',
      'Màu Hồng Nude',
      'Hai Yen 1998',
      1,
      680000,
      680000,
      'https://miraemb.s3.ap-southeast-1.amazonaws.com/wp-content/uploads/2026/08/MIRA-Post-IG-1-1.png'
    );

    console.log('Seeded sample customers and orders successfully.');
  }

  console.log('--- Seeding Done ---');
}

seedDatabase();
