import { FALLBACK_PRODUCTS } from "./products-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  regular_price: number;
  category: string;
  category_slug: string;
  primary_image: string;
  images: string[];
  collection?: string;
  short_description?: string;
  description?: string;
  is_featured: boolean;
  in_stock: boolean;
  allow_embroidery: boolean;
  badge?: string;
  variants?: string[];
}

export interface Customer {
  id?: number;
  name: string;
  phone: string;
  email?: string;
  address: string;
  city?: string;
  notes?: string;
  total_spent?: number;
  orders_count?: number;
  created_at?: string;
}

export interface OrderItem {
  id?: number;
  productId?: number;
  productName: string;
  variant?: string;
  customText?: string;
  quantity: number;
  unitPrice: number;
  totalPrice?: number;
  imageUrl?: string;
}

export interface Order {
  id?: number;
  order_code: string;
  customer_id?: number;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  shipping_address: string;
  city?: string;
  subtotal: number;
  shipping_fee: number;
  total_amount: number;
  payment_method: string;
  payment_status: string;
  order_status: string;
  custom_embroidery_note?: string;
  notes?: string;
  created_at?: string;
  items?: OrderItem[];
}

export async function fetchProducts(params?: { category?: string; featured?: boolean; search?: string }): Promise<Product[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== "all") query.set("category", params.category);
    if (params?.featured) query.set("featured", "1");
    if (params?.search) query.set("search", params.search);

    const res = await fetch(`${API_BASE_URL}/products?${query.toString()}`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (json.data && json.data.length > 0) return json.data;
    }
  } catch (err) {
    console.warn("Backend API unavailable, using fallback catalog:", err);
  }

  // Filter fallback products
  return FALLBACK_PRODUCTS.filter((p) => {
    const matchCat =
      !params?.category ||
      params.category === "all" ||
      p.category_slug === params.category ||
      p.category.toLowerCase().includes(params.category.toLowerCase());
    const matchFeatured = !params?.featured || p.is_featured;
    const matchSearch =
      !params?.search ||
      p.name.toLowerCase().includes(params.search.toLowerCase()) ||
      (p.short_description && p.short_description.toLowerCase().includes(params.search.toLowerCase()));
    return matchCat && matchFeatured && matchSearch;
  });
}

export async function fetchProductById(idOrSlug: string | number): Promise<Product | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${idOrSlug}`, { cache: "no-store" });
    if (res.ok) {
      const json = await res.json();
      if (json.data) return json.data;
    }
  } catch (err) {
    console.warn("Backend API unavailable, using fallback product lookup:", err);
  }

  const idNum = Number(idOrSlug);
  return FALLBACK_PRODUCTS.find((p) => (!isNaN(idNum) && p.id === idNum) || p.slug === String(idOrSlug)) || null;
}

export async function createOrder(payload: {
  customer: Customer;
  items: OrderItem[];
  paymentMethod: string;
  customEmbroideryNote?: string;
  notes?: string;
}) {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Không thể tạo đơn hàng.");
  }
  return data;
}

export async function trackOrder(orderCodeOrQuery: string, contact?: string) {
  const params = new URLSearchParams();
  if (contact !== undefined) {
    if (orderCodeOrQuery) params.set("orderCode", orderCodeOrQuery);
    if (contact) params.set("contact", contact);
    params.set("query", orderCodeOrQuery || contact || "");
  } else {
    params.set("query", orderCodeOrQuery);
  }

  const res = await fetch(`${API_BASE_URL}/orders/track?${params.toString()}`, {
    cache: "no-store",
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Không tìm thấy đơn hàng.");
  }
  return data.data as Order[];
}

export async function fetchCustomers(search?: string) {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  const res = await fetch(`${API_BASE_URL}/customers${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch customers");
  const json = await res.json();
  return json.data as Customer[];
}

export async function fetchCustomerDetail(id: number) {
  const res = await fetch(`${API_BASE_URL}/customers/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch customer detail");
  const json = await res.json();
  return json.data;
}

export async function fetchOrders(status?: string) {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const res = await fetch(`${API_BASE_URL}/orders${query}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch orders");
  const json = await res.json();
  return json.data as Order[];
}

export async function updateOrderStatus(orderId: number, status: { order_status?: string; payment_status?: string }) {
  const res = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(status),
  });
  if (!res.ok) throw new Error("Failed to update order status");
  return await res.json();
}

export async function fetchStats() {
  const res = await fetch(`${API_BASE_URL}/stats`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch stats");
  const json = await res.json();
  return json.data;
}

export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(amount);
}
