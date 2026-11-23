const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Thuy Shop Backend API', time: new Date().toISOString() });
});

// ================= PRODUCT APIS =================

// List products
app.get('/api/products', (req, res) => {
  try {
    const { category, featured, search } = req.query;
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
      sql += ' AND (category_slug = ? OR category = ?)';
      params.push(category, category);
    }
    if (featured === '1' || featured === 'true') {
      sql += ' AND is_featured = 1';
    }
    if (search) {
      sql += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }
    sql += ' ORDER BY id ASC';

    const products = db.prepare(sql).all(...params).map(p => ({
      ...p,
      images: JSON.parse(p.images || '[]'),
      is_featured: Boolean(p.is_featured),
      in_stock: Boolean(p.in_stock),
      allow_embroidery: Boolean(p.allow_embroidery)
    }));

    res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get single product
app.get('/api/products/:identifier', (req, res) => {
  try {
    const { identifier } = req.params;
    let product;

    if (!isNaN(identifier)) {
      product = db.prepare('SELECT * FROM products WHERE id = ?').get(Number(identifier));
    }
    if (!product) {
      product = db.prepare('SELECT * FROM products WHERE slug = ?').get(identifier);
    }

    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    product.images = JSON.parse(product.images || '[]');
    product.is_featured = Boolean(product.is_featured);
    product.in_stock = Boolean(product.in_stock);
    product.allow_embroidery = Boolean(product.allow_embroidery);

    res.json({ success: true, data: product });
  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Categories list
app.get('/api/categories', (req, res) => {
  try {
    const categories = db.prepare(`
      SELECT category as name, category_slug as slug, COUNT(*) as count,
             MAX(primary_image) as sample_image
      FROM products
      GROUP BY category, category_slug
      ORDER BY count DESC
    `).all();

    res.json({ success: true, data: categories });
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ================= ORDER & CUSTOMER APIS =================

// Create Order (Saves or updates customer info, records order & items)
app.post('/api/orders', (req, res) => {
  try {
    const { customer, items, paymentMethod = 'cod', customEmbroideryNote = '', notes = '' } = req.body;

    if (!customer || !customer.name || !customer.phone || !customer.address) {
      return res.status(400).json({
        success: false,
        error: 'Vui lòng cung cấp đầy đủ thông tin: Tên, Số điện thoại và Địa chỉ giao hàng.'
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Giỏ hàng của bạn đang trống.'
      });
    }

    // 1. Calculate totals
    let subtotal = 0;
    const validatedItems = items.map(item => {
      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      const price = Math.max(0, parseInt(item.unitPrice || item.price, 10) || 0);
      const total = qty * price;
      subtotal += total;
      return {
        productId: item.productId || item.id || null,
        productName: item.productName || item.name || 'Sản phẩm Thúy Shop',
        variant: item.variant || 'Tiêu chuẩn',
        customText: item.customText || '',
        quantity: qty,
        unitPrice: price,
        totalPrice: total,
        imageUrl: item.imageUrl || item.primary_image || ''
      };
    });

    const shippingFee = subtotal >= 1000000 ? 0 : 30000;
    const totalAmount = subtotal + shippingFee;

    // 2. Find or create Customer
    const normalizedPhone = customer.phone.replace(/[\s.-]/g, '');
    let existingCustomer = db.prepare('SELECT * FROM customers WHERE phone = ?').get(normalizedPhone);
    let customerId;

    if (existingCustomer) {
      customerId = existingCustomer.id;
      // Update customer stats and current address
      db.prepare(`
        UPDATE customers
        SET name = ?,
            email = COALESCE(?, email),
            address = ?,
            city = COALESCE(?, city),
            total_spent = total_spent + ?,
            orders_count = orders_count + 1,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(
        customer.name.trim(),
        customer.email ? customer.email.trim() : null,
        customer.address.trim(),
        customer.city ? customer.city.trim() : null,
        totalAmount,
        customerId
      );
    } else {
      const createCust = db.prepare(`
        INSERT INTO customers (name, phone, email, address, city, notes, total_spent, orders_count)
        VALUES (?, ?, ?, ?, ?, ?, ?, 1)
      `).run(
        customer.name.trim(),
        normalizedPhone,
        customer.email ? customer.email.trim() : null,
        customer.address.trim(),
        customer.city ? customer.city.trim() : null,
        customer.notes || null,
        totalAmount
      );
      customerId = createCust.lastInsertRowid;
    }

    // 3. Generate unique order code (e.g. THUY-123456)
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const orderCode = `THUY-${randomCode}`;

    // 4. Insert Order
    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_code, customer_id, customer_name, customer_phone, customer_email,
        shipping_address, city, subtotal, shipping_fee, total_amount,
        payment_method, payment_status, order_status, custom_embroidery_note, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', 'pending', ?, ?)
    `);

    const orderRes = insertOrder.run(
      orderCode,
      customerId,
      customer.name.trim(),
      normalizedPhone,
      customer.email ? customer.email.trim() : null,
      customer.address.trim(),
      customer.city ? customer.city.trim() : null,
      subtotal,
      shippingFee,
      totalAmount,
      paymentMethod,
      customEmbroideryNote,
      notes
    );

    const orderId = orderRes.lastInsertRowid;

    // 5. Insert Order Items
    const insertItem = db.prepare(`
      INSERT INTO order_items (
        order_id, product_id, product_name, variant, custom_text,
        quantity, unit_price, total_price, image_url
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const it of validatedItems) {
      insertItem.run(
        orderId,
        it.productId,
        it.productName,
        it.variant,
        it.customText,
        it.quantity,
        it.unitPrice,
        it.totalPrice,
        it.imageUrl
      );
    }

    res.status(201).json({
      success: true,
      message: 'Đặt hàng thành công!',
      data: {
        orderId,
        orderCode,
        customerId,
        customerName: customer.name,
        customerPhone: normalizedPhone,
        subtotal,
        shippingFee,
        totalAmount,
        paymentMethod,
        orderStatus: 'pending',
        itemsCount: validatedItems.length
      }
    });
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Order Tracking API (Lookup by order_code, phone number, or email)
app.get('/api/orders/track', (req, res) => {
  try {
    const { query, orderCode, contact } = req.query;
    const rawCode = (orderCode || '').trim();
    const rawContact = (contact || '').trim();
    const rawQuery = (query || '').trim();

    if (!rawCode && !rawContact && !rawQuery) {
      return res.status(400).json({ success: false, error: 'Vui lòng nhập Mã đơn hàng hoặc Số điện thoại/Email để tra cứu.' });
    }

    let orders = [];

    // If both orderCode and contact provided
    if (rawCode && rawContact) {
      const cleanContact = rawContact.replace(/[\s.-]/g, '');
      const cleanCode = rawCode.replace(/[\s.-]/g, '').toUpperCase();
      orders = db.prepare(`
        SELECT * FROM orders 
        WHERE (order_code = ? OR order_code LIKE ? OR order_code = ?)
          AND (customer_phone = ? OR customer_email = ? OR customer_phone LIKE ? OR customer_email LIKE ?)
        ORDER BY id DESC
      `).all(
        cleanCode,
        `%${cleanCode}%`,
        `THUY-${cleanCode}`,
        cleanContact,
        rawContact,
        `%${cleanContact}%`,
        `%${rawContact}%`
      );
    } else {
      // Single field query (either orderCode, contact, or legacy query)
      const q = rawCode || rawContact || rawQuery;
      const cleanQ = q.replace(/[\s.-]/g, '');
      const upperQ = q.toUpperCase();
      
      orders = db.prepare(`
        SELECT * FROM orders 
        WHERE order_code = ? 
           OR order_code = ?
           OR order_code LIKE ?
           OR customer_phone = ? 
           OR customer_email = ?
           OR customer_phone LIKE ?
           OR customer_email LIKE ?
        ORDER BY id DESC
      `).all(
        upperQ,
        `THUY-${cleanQ.toUpperCase()}`,
        `%${cleanQ}%`,
        cleanQ,
        q,
        `%${cleanQ}%`,
        `%${q}%`
      );
    }

    if (orders.length === 0) {
      return res.status(404).json({
        success: false,
        error: `Không tìm thấy đơn hàng nào khớp với thông tin đã nhập. Vui lòng kiểm tra lại mã đơn hàng hoặc số điện thoại/email.`
      });
    }

    // Attach items for each order
    const getItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?');
    const result = orders.map(ord => ({
      ...ord,
      items: getItems.all(ord.id)
    }));

    res.json({ success: true, count: result.length, data: result });
  } catch (err) {
    console.error('Error tracking order:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// List all orders (Admin)
app.get('/api/orders', (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    let sql = 'SELECT * FROM orders';
    const params = [];

    if (status) {
      sql += ' WHERE order_status = ?';
      params.push(status);
    }
    sql += ' ORDER BY id DESC LIMIT ?';
    params.push(parseInt(limit, 10));

    const orders = db.prepare(sql).all(...params);
    const getItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?');

    const ordersWithItems = orders.map(ord => ({
      ...ord,
      items: getItems.all(ord.id)
    }));

    res.json({ success: true, count: ordersWithItems.length, data: ordersWithItems });
  } catch (err) {
    console.error('Error fetching orders:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update order status (Admin)
app.patch('/api/orders/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { order_status, payment_status } = req.body;

    const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(id));
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    let updates = [];
    let params = [];

    if (order_status) {
      updates.push('order_status = ?');
      params.push(order_status);
    }
    if (payment_status) {
      updates.push('payment_status = ?');
      params.push(payment_status);
    }

    if (updates.length > 0) {
      updates.push('updated_at = CURRENT_TIMESTAMP');
      params.push(Number(id));
      db.prepare(`UPDATE orders SET ${updates.join(', ')} WHERE id = ?`).run(...params);
    }

    const updatedOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(id));
    res.json({ success: true, data: updatedOrder });
  } catch (err) {
    console.error('Error updating order:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ================= CUSTOMERS MANAGEMENT APIS =================

// List customers
app.get('/api/customers', (req, res) => {
  try {
    const { search } = req.query;
    let sql = 'SELECT * FROM customers';
    const params = [];

    if (search) {
      sql += ' WHERE name LIKE ? OR phone LIKE ? OR email LIKE ?';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    sql += ' ORDER BY orders_count DESC, total_spent DESC, id DESC';

    const customers = db.prepare(sql).all(...params);
    res.json({ success: true, count: customers.length, data: customers });
  } catch (err) {
    console.error('Error fetching customers:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Customer details with orders history
app.get('/api/customers/:id', (req, res) => {
  try {
    const { id } = req.params;
    const customer = db.prepare('SELECT * FROM customers WHERE id = ?').get(Number(id));
    if (!customer) {
      return res.status(404).json({ success: false, error: 'Customer not found' });
    }

    const customerOrders = db.prepare('SELECT * FROM orders WHERE customer_id = ? ORDER BY id DESC').all(Number(id));
    const getItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?');

    const ordersWithItems = customerOrders.map(ord => ({
      ...ord,
      items: getItems.all(ord.id)
    }));

    res.json({
      success: true,
      data: {
        ...customer,
        orders: ordersWithItems
      }
    });
  } catch (err) {
    console.error('Error fetching customer detail:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Overall stats
app.get('/api/stats', (req, res) => {
  try {
    const totalCustomers = db.prepare('SELECT COUNT(*) as count FROM customers').get().count;
    const totalOrders = db.prepare('SELECT COUNT(*) as count, SUM(total_amount) as revenue FROM orders').get();
    const pendingOrders = db.prepare("SELECT COUNT(*) as count FROM orders WHERE order_status = 'pending'").get().count;
    const totalProducts = db.prepare('SELECT COUNT(*) as count FROM products').get().count;

    res.json({
      success: true,
      data: {
        customersCount: totalCustomers,
        ordersCount: totalOrders.count || 0,
        totalRevenue: totalOrders.revenue || 0,
        pendingOrdersCount: pendingOrders,
        productsCount: totalProducts
      }
    });
  } catch (err) {
    console.error('Error getting stats:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`Thuy Shop Backend Server running on port ${PORT}`);
  console.log(`REST API available at: http://localhost:${PORT}/api`);
  console.log(`===============================================`);
});
