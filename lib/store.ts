// Cart + orders store (localStorage) — Adom Stores.
// Same-browser state shared by the public shop, /admin and /customer.
import { PRODUCTS, SHOP_WHATSAPP, type Product } from './data';

export interface CartItem {
  productId: string;
  variant: string;
  qty: number;
}

export type OrderStatus = 'Received' | 'Packed' | 'Out for delivery' | 'Delivered' | 'Cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  variant: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  number: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryOption: string;
  deliveryLabel: string;
  payment: string;
  paymentLabel: string;
  paymentRef: string;
  name: string;
  phone: string;
  address: string;
  status: OrderStatus;
  createdAt: string;
  statusLog: { status: OrderStatus; at: string }[];
}

const PAYMENT_REF_PREFIX: Record<string, string> = {
  momo: 'MTN',
  telecel: 'TCL',
  card: 'CARD',
};

/** Payment reference for an order (MTN-ADS-2026-1042). Older saved orders
 *  without one get it derived from their number, so the admin always shows it. */
export function orderPaymentRef(o: Order): string {
  if (o.paymentRef) return o.paymentRef;
  const prefix = PAYMENT_REF_PREFIX[o.payment] ?? 'PAY';
  return prefix + '-' + o.number;
}

const CART_KEY = 'adom-cart-v2';
const ORDERS_KEY = 'adom-orders-v2';
const WISHLIST_KEY = 'adom-wishlist-v2';

function read<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event('adom-store'));
}

// ---- Cart ----
export function loadCart(): CartItem[] {
  return read<CartItem[]>(CART_KEY, []);
}

export function cartCount(): number {
  return loadCart().reduce((n, i) => n + i.qty, 0);
}

export function addToCart(productId: string, variant: string, qty: number) {
  const cart = loadCart();
  const found = cart.find((i) => i.productId === productId && i.variant === variant);
  if (found) found.qty += qty;
  else cart.push({ productId, variant, qty });
  write(CART_KEY, cart);
}

export function updateCartQty(productId: string, variant: string, qty: number) {
  let cart = loadCart();
  if (qty <= 0) cart = cart.filter((i) => !(i.productId === productId && i.variant === variant));
  else {
    const found = cart.find((i) => i.productId === productId && i.variant === variant);
    if (found) found.qty = qty;
  }
  write(CART_KEY, cart);
}

export function clearCart() {
  write(CART_KEY, []);
}

// ---- Orders ----
export function loadOrders(): Order[] {
  return read<Order[]>(ORDERS_KEY, []);
}

export function getOrder(number: string): Order | undefined {
  const n = number.trim().toUpperCase();
  return loadOrders().find((o) => o.number.toUpperCase() === n);
}

export function placeOrder(order: Omit<Order, 'id' | 'number' | 'paymentRef' | 'createdAt' | 'statusLog'>): Order {
  const orders = loadOrders();
  const seq = 1000 + orders.length + Math.floor(Math.random() * 800);
  const now = new Date().toISOString();
  const number = 'ADS-2026-' + seq;
  const full: Order = {
    ...order,
    id: 'ord-' + Date.now(),
    number,
    paymentRef: (PAYMENT_REF_PREFIX[order.payment] ?? 'PAY') + '-' + number,
    createdAt: now,
    statusLog: [{ status: order.status, at: now }],
  };
  orders.unshift(full);
  write(ORDERS_KEY, orders);
  clearCart();
  return full;
}

export function advanceOrder(id: string, status: OrderStatus) {
  const orders = loadOrders();
  const o = orders.find((x) => x.id === id);
  if (!o) return;
  o.status = status;
  o.statusLog.push({ status, at: new Date().toISOString() });
  write(ORDERS_KEY, orders);
}

export function cancelOrder(id: string) {
  advanceOrder(id, 'Cancelled');
}

// ---- Admin order status ----
// Admin-facing labels. Pending = order received, Paid = packed and paid.
// They map onto the shop's fulfilment stages so order tracking keeps working.
export type AdminStatusLabel = 'Pending' | 'Paid' | 'Out for delivery' | 'Delivered' | 'Cancelled';

const ADMIN_STATUS_TO_ORDER: Record<AdminStatusLabel, OrderStatus> = {
  Pending: 'Received',
  Paid: 'Packed',
  'Out for delivery': 'Out for delivery',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
};

const ORDER_TO_ADMIN_STATUS: Record<OrderStatus, AdminStatusLabel> = {
  Received: 'Pending',
  Packed: 'Paid',
  'Out for delivery': 'Out for delivery',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
};

export function adminStatusLabel(status: OrderStatus): AdminStatusLabel {
  return ORDER_TO_ADMIN_STATUS[status];
}

export function setAdminStatus(id: string, label: AdminStatusLabel) {
  advanceOrder(id, ADMIN_STATUS_TO_ORDER[label]);
}

// ---- Products (admin-managed, localStorage) ----
const PRODUCTS_KEY = 'adom-products-v2';

export function loadProducts(): Product[] {
  const stored = read<Product[]>(PRODUCTS_KEY, []);
  return stored.length > 0 ? stored : PRODUCTS;
}

export function saveProducts(list: Product[]) {
  write(PRODUCTS_KEY, list);
}

export function getMergedProduct(id: string): Product | undefined {
  return loadProducts().find((p) => p.id === id);
}

export function upsertProduct(product: Product) {
  const list = loadProducts();
  const i = list.findIndex((p) => p.id === product.id);
  if (i >= 0) list[i] = product;
  else list.unshift(product);
  saveProducts(list);
}

export function removeProduct(id: string) {
  saveProducts(loadProducts().filter((p) => p.id !== id));
}

// ---- Shop settings (admin-managed, localStorage) ----
export interface ShopSettings {
  shopName: string;
  whatsapp: string;
  address: string;
  accraFee: number;
  nationwideFee: number;
  freeAccraOver: number;
  payments: { momo: boolean; telecel: boolean; card: boolean };
}

const SETTINGS_KEY = 'adom-settings-v2';

export const DEFAULT_SETTINGS: ShopSettings = {
  shopName: 'Adom Stores',
  whatsapp: '+233 24 000 0000',
  address: 'Osu, Accra',
  accraFee: 15,
  nationwideFee: 35,
  freeAccraOver: 300,
  payments: { momo: true, telecel: true, card: true },
};

export function loadSettings(): ShopSettings {
  const stored = read<Partial<ShopSettings>>(SETTINGS_KEY, {});
  return { ...DEFAULT_SETTINGS, ...stored, payments: { ...DEFAULT_SETTINGS.payments, ...(stored.payments ?? {}) } };
}

export function saveSettings(settings: ShopSettings) {
  write(SETTINGS_KEY, settings);
}

// ---- Wishlist ----
export function loadWishlist(): string[] {
  return read<string[]>(WISHLIST_KEY, []);
}

export function isWishlisted(productId: string): boolean {
  return loadWishlist().includes(productId);
}

export function toggleWishlist(productId: string): boolean {
  const list = loadWishlist();
  const i = list.indexOf(productId);
  if (i >= 0) list.splice(i, 1);
  else list.push(productId);
  write(WISHLIST_KEY, list);
  return i < 0;
}

// ---- WhatsApp ----
export function waLink(message: string): string {
  return 'https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(message);
}

export function productWaMessage(name: string, variant: string, price: number): string {
  return (
    'Hello Adom Stores! I would like to order:\n' +
    '• ' +
    name +
    ' (' +
    variant +
    ') — GH₵' +
    price.toLocaleString('en-GH') +
    '\nPlease confirm availability and delivery. Thank you!'
  );
}

export function orderWaMessage(order: Order): string {
  const lines = order.items.map(
    (i) => '• ' + i.qty + ' × ' + i.name + ' (' + i.variant + ') — GH₵' + (i.price * i.qty).toLocaleString('en-GH'),
  );
  return (
    'Hello Adom Stores! My order ' +
    order.number +
    ':\n' +
    lines.join('\n') +
    '\nDelivery: ' +
    order.deliveryLabel +
    ' (GH₵' +
    order.deliveryFee +
    ')\nPayment: ' +
    order.paymentLabel +
    '\nTotal: GH₵' +
    order.total.toLocaleString('en-GH') +
    '\nName: ' +
    order.name +
    '\nAddress: ' +
    order.address
  );
}
