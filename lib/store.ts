// Cart + orders store (localStorage) — Adom Stores demo
// Same-browser state shared by the public shop, /admin and /customer.
import { SHOP_WHATSAPP } from './data';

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
  name: string;
  phone: string;
  address: string;
  status: OrderStatus;
  createdAt: string;
  statusLog: { status: OrderStatus; at: string }[];
}

export interface QuoteRequest {
  id: string;
  productId: string;
  productName: string;
  qty: string;
  name: string;
  phone: string;
  note: string;
  createdAt: string;
}

const CART_KEY = 'adom-cart';
const ORDERS_KEY = 'adom-orders';
const QUOTES_KEY = 'adom-quotes';
const WAITLIST_KEY = 'adom-waitlist';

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

export function placeOrder(order: Omit<Order, 'id' | 'number' | 'createdAt' | 'statusLog'>): Order {
  const orders = loadOrders();
  const seq = 1000 + orders.length + Math.floor(Math.random() * 800);
  const now = new Date().toISOString();
  const full: Order = {
    ...order,
    id: 'ord-' + Date.now(),
    number: 'ADS-2026-' + seq,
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

// ---- Quote requests (bulk) ----
export function loadQuotes(): QuoteRequest[] {
  return read<QuoteRequest[]>(QUOTES_KEY, []);
}

export function addQuote(q: Omit<QuoteRequest, 'id' | 'createdAt'>): QuoteRequest {
  const quotes = loadQuotes();
  const full: QuoteRequest = { ...q, id: 'qt-' + Date.now(), createdAt: new Date().toISOString() };
  quotes.unshift(full);
  write(QUOTES_KEY, quotes);
  return full;
}

// ---- Waitlist ----
export function loadWaitlist(): string[] {
  return read<string[]>(WAITLIST_KEY, []);
}

export function joinWaitlist(productId: string) {
  const list = loadWaitlist();
  if (!list.includes(productId)) list.push(productId);
  write(WAITLIST_KEY, list);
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
