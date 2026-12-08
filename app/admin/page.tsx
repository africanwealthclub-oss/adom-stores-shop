'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { DEMO_EMAIL, DEMO_PASSWORD, PRODUCTS, formatGHS } from '../../lib/data';
import { advanceOrder, cancelOrder, loadOrders, type Order, type OrderStatus } from '../../lib/store';

const NEXT: Record<string, OrderStatus | null> = {
  Received: 'Packed',
  Packed: 'Out for delivery',
  'Out for delivery': 'Delivered',
  Delivered: null,
  Cancelled: null,
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<'orders' | 'products'>('orders');
  const [q, setQ] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.sessionStorage.getItem('adom-admin') === '1') {
      setAuthed(true);
    }
    setOrders(loadOrders());
    const onStore = () => setOrders(loadOrders());
    window.addEventListener('adom-store', onStore);
    return () => window.removeEventListener('adom-store', onStore);
  }, []);

  const revenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((n, o) => n + o.total, 0),
    [orders],
  );
  const shown = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return orders;
    return orders.filter(
      (o) =>
        o.number.toLowerCase().includes(query) ||
        o.name.toLowerCase().includes(query) ||
        o.phone.includes(query),
    );
  }, [orders, q]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      window.sessionStorage.setItem('adom-admin', '1');
      setAuthed(true);
      setError('');
    } else {
      setError('That login does not match the demo account.');
    }
  };

  if (!authed) {
    return (
      <>
        <Header />
        <main id="main" className="wrap">
          <div className="panel login-box">
            <h1 className="page-title">Shop admin</h1>
            <p className="page-sub">Demo login — orders placed in this browser show up here.</p>
            <div className="demo-creds">
              Demo account — email: <b>{DEMO_EMAIL}</b> · password: <b>{DEMO_PASSWORD}</b>
            </div>
            <form onSubmit={login}>
              <div className="field">
                <label htmlFor="admin-email">Email</label>
                <input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
              </div>
              <div className="field">
                <label htmlFor="admin-pass">Password</label>
                <input id="admin-pass" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
              </div>
              {error && <p className="field-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary btn-block">
                Sign in
              </button>
            </form>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main id="main" className="wrap">
        <h1 className="page-title">Shop admin</h1>
        <p className="page-sub">Orders and products for this demo shop (saved in this browser).</p>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Orders</div>
            <div className="kpi-value">{orders.length}</div>
            <div className="kpi-sub">All time, this browser</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Revenue</div>
            <div className="kpi-value">{formatGHS(revenue)}</div>
            <div className="kpi-sub">Excluding cancelled</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Products</div>
            <div className="kpi-value">{PRODUCTS.length}</div>
            <div className="kpi-sub">Across {new Set(PRODUCTS.map((p) => p.category)).size} categories</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Open orders</div>
            <div className="kpi-value">{orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled').length}</div>
            <div className="kpi-sub">Need packing or delivery</div>
          </div>
        </div>

        <div className="tabs" role="tablist" aria-label="Admin sections">
          <button type="button" className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
            Orders
          </button>
          <button type="button" className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>
            Products
          </button>
        </div>

        {tab === 'orders' ? (
          <>
            <div className="admin-filters">
              <div className="header-search">
                <input
                  type="search"
                  placeholder="Search order number, name or phone…"
                  aria-label="Search orders"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
            </div>
            {shown.length === 0 ? (
              <div className="panel empty">
                <h2>No orders yet</h2>
                <p>Place a test order from the shop — it will appear here right away.</p>
                <Link className="btn btn-primary" href="/">
                  Go to the shop
                </Link>
              </div>
            ) : (
              <div className="panel" style={{ overflowX: 'auto' }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((o) => (
                      <tr key={o.id}>
                        <td>
                          <b>{o.number}</b>
                          <br />
                          <span className="muted">{new Date(o.createdAt).toLocaleDateString('en-GH')}</span>
                        </td>
                        <td>
                          {o.name}
                          <br />
                          <span className="muted">{o.phone}</span>
                        </td>
                        <td>{o.items.map((i) => `${i.qty} × ${i.name} (${i.variant})`).join(', ')}</td>
                        <td><b>{formatGHS(o.total)}</b></td>
                        <td>
                          <span className={`status-pill ${o.status === 'Packed' ? 'packed' : o.status === 'Out for delivery' ? 'out' : o.status === 'Delivered' ? 'delivered' : o.status === 'Cancelled' ? 'cancelled' : ''}`}>
                            {o.status}
                          </span>
                        </td>
                        <td>
                          {NEXT[o.status] && (
                            <button type="button" className="btn btn-sm" onClick={() => advanceOrder(o.id, NEXT[o.status]!)}>
                              → {NEXT[o.status]}
                            </button>
                          )}{' '}
                          {o.status !== 'Cancelled' && o.status !== 'Delivered' && (
                            <button type="button" className="btn btn-sm" onClick={() => cancelOrder(o.id)}>
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <div className="panel" style={{ overflowX: 'auto' }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Designer</th>
                  <th>Price</th>
                  <th>Stock</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/product/${p.id}`}><b>{p.name}</b></Link>
                    </td>
                    <td>{p.category}</td>
                    <td>{p.designer}</td>
                    <td>{formatGHS(p.price)}</td>
                    <td>{p.stock === 'low' ? 'Only a few left' : 'In stock'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
