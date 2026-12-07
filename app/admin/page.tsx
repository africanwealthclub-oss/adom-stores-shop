'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import { Logo } from '../../components/Logo';
import { FASHION_CATEGORIES, ORDER_STAGES, PRODUCTS, STOCK_LABEL, formatGHS, getProduct } from '../../lib/data';
import {
  Order,
  advanceOrder,
  loadOrders,
  orderWaMessage,
  waLink,
} from '../../lib/store';

const DEMO_EMAIL = 'demo@adomstores.com';
const DEMO_PASS = 'demo123';

type Tab = 'orders' | 'products' | 'customers';

const NEXT_STATUS: Record<string, string> = {
  Received: 'Packed',
  Packed: 'Out for delivery',
  'Out for delivery': 'Delivered',
};

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASS);
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<Tab>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderQuery, setOrderQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  useEffect(() => {
    const load = () => {
      setOrders(loadOrders());
    };
    load();
    window.addEventListener('adom-store', load);
    return () => window.removeEventListener('adom-store', load);
  }, []);

  const customers = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; orders: number; spent: number }>();
    for (const o of orders) {
      const key = o.phone;
      const c = map.get(key) ?? { name: o.name, phone: o.phone, orders: 0, spent: 0 };
      c.orders += 1;
      c.spent += o.total;
      map.set(key, c);
    }
    return [...map.values()].sort((a, b) => b.spent - a.spent);
  }, [orders]);

  const openOrders = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled');
  const revenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((n, o) => n + o.total, 0);
  const todayCount = orders.filter((o) => {
    const d = new Date(o.createdAt);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;
  const avgOrder = orders.length > 0 ? Math.round(revenue / orders.length) : 0;
  const statusCounts = ORDER_STAGES.map((s) => ({
    stage: s,
    count: orders.filter((o) => o.status === s).length,
  }));
  const cancelledCount = orders.filter((o) => o.status === 'Cancelled').length;
  const maxStatus = Math.max(1, ...statusCounts.map((s) => s.count), cancelledCount);
  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'All' && o.status !== statusFilter) return false;
    const q = orderQuery.trim().toLowerCase();
    if (q && !(o.number + ' ' + o.name + ' ' + o.phone).toLowerCase().includes(q)) return false;
    return true;
  });

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim() === DEMO_EMAIL && password === DEMO_PASS) setLoggedIn(true);
    else setLoginError('That login does not match the demo account. The demo login is shown on this page.');
  }

  if (!loggedIn) {
    return (
      <>
        <div className="sample-bar">
          <b>SAMPLE SHOP</b> — demo admin. No real shop data here.
        </div>
        <Header />
        <main className="wrap" id="main">
          <div className="panel login-box">
            <Logo />
            <h1 className="page-title" style={{ marginTop: 14 }}>Shop admin</h1>
            <p className="page-sub">Demo login — the details are shown on this page.</p>
            <div className="demo-creds">
              <b>Demo login</b>
              <br />
              Email: {DEMO_EMAIL}
              <br />
              Password: {DEMO_PASS}
            </div>
            <form onSubmit={handleLogin}>
              <div className="field">
                <label>Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder={DEMO_EMAIL} />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="demo123"
                />
              </div>
              {loginError && <p style={{ color: 'var(--red)', fontSize: '0.9rem' }}>{loginError}</p>}
              <button className="btn btn-primary btn-block" type="submit">
                Log in to demo admin
              </button>
            </form>
            <p className="note" style={{ marginTop: 12 }}>
              This admin is a browser-local demo: orders placed in this browser appear
              here. Nothing leaves this device.
            </p>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo admin (logged in as demo).
      </div>
      <Header />
      <main className="wrap" id="main">
        <h1 className="page-title">Adom Stores — admin</h1>
        <p className="page-sub">
          {orders.length} order(s) · {openOrders.length} still open ·{' '}
          {formatGHS(revenue)} in orders (sample data)
        </p>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Revenue (sample)</div>
            <div className="kpi-value">{formatGHS(revenue)}</div>
            <div className="kpi-sub">{orders.length} order(s) placed in this browser</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Open orders</div>
            <div className="kpi-value">{openOrders.length}</div>
            <div className="kpi-sub">Need packing or delivery</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Orders today</div>
            <div className="kpi-value">{todayCount}</div>
            <div className="kpi-sub">Average order {formatGHS(avgOrder)}</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Pieces on sale</div>
            <div className="kpi-value">{PRODUCTS.filter((p) => p.compareAt).length}</div>
            <div className="kpi-sub">{PRODUCTS.filter((p) => p.stock === 'low' || p.stock === 'out').length} low or out of stock</div>
          </div>
        </div>

        <div className="panel" style={{ marginBottom: 16 }}>
          <h2>Orders by status</h2>
          <div className="chart">
            {statusCounts.map((s) => (
              <div className="chart-row" key={s.stage}>
                <span>{s.stage}</span>
                <span className="bar-track">
                  <span
                    className="bar-fill"
                    style={{ display: 'block', width: `${Math.round((s.count / maxStatus) * 100)}%` }}
                  />
                </span>
                <b>{s.count}</b>
              </div>
            ))}
            <div className="chart-row">
              <span>Cancelled</span>
              <span className="bar-track">
                <span
                  className="bar-fill muted-bar"
                  style={{ display: 'block', width: `${Math.round((cancelledCount / maxStatus) * 100)}%` }}
                />
              </span>
              <b>{cancelledCount}</b>
            </div>
          </div>
        </div>

        <div className="panel" style={{ marginBottom: 16 }}>
          <h2>Top pieces — most reviewed</h2>
          <p className="muted" style={{ marginTop: 0 }}>
            Ranked by review count from the catalogue (sample data, not sales).
          </p>
          <div className="chart">
            {[...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 5).map((p) => (
              <div className="chart-row" key={p.id}>
                <span>{p.name}</span>
                <span className="bar-track">
                  <span
                    className="bar-fill"
                    style={{ display: 'block', width: `${Math.round((p.reviews / Math.max(...PRODUCTS.map((x) => x.reviews))) * 100)}%` }}
                  />
                </span>
                <b>{p.reviews} reviews</b>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ marginBottom: 16 }}>
          <h2>Revenue by category</h2>
          {orders.length === 0 ? (
            <p className="muted">
              No orders yet in this browser — revenue by category will appear here
              once demo orders are placed. Nothing is invented for this chart.
            </p>
          ) : (
            <div className="chart">
              {FASHION_CATEGORIES.map((c) => {
                const total = orders.reduce(
                  (n, o) =>
                    n +
                    o.items.reduce((m, i) => {
                      const p = getProduct(i.productId);
                      return p && p.category === c ? m + i.price * i.qty : m;
                    }, 0),
                  0,
                );
                const max = Math.max(
                  1,
                  ...FASHION_CATEGORIES.map((cc) =>
                    orders.reduce(
                      (n, o) =>
                        n +
                        o.items.reduce((m, i) => {
                          const p = getProduct(i.productId);
                          return p && p.category === cc ? m + i.price * i.qty : m;
                        }, 0),
                      0,
                    ),
                  ),
                );
                return (
                  <div className="chart-row" key={c}>
                    <span>{c}</span>
                    <span className="bar-track">
                      <span
                        className="bar-fill"
                        style={{ display: 'block', width: `${Math.round((total / max) * 100)}%` }}
                      />
                    </span>
                    <b>{formatGHS(total)}</b>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="tabs">
          <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
            Orders ({orders.length})
          </button>
          <button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}>
            Products ({PRODUCTS.length})
          </button>
          <button className={tab === 'customers' ? 'active' : ''} onClick={() => setTab('customers')}>
            Customers ({customers.length})
          </button>
        </div>

        {tab === 'orders' && (
          <div className="panel">
            <div className="admin-filters">
              <div className="header-search">
                <span aria-hidden="true">⌕</span>
                <input
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="Search order number, name or phone…"
                  aria-label="Search orders"
                />
              </div>
              <label className="muted" style={{ fontSize: '0.88rem', fontWeight: 600 }} htmlFor="status-filter">
                Status
              </label>
              <select
                id="status-filter"
                className="sort-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All statuses</option>
                {ORDER_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
                <option value="Cancelled">Cancelled</option>
              </select>
              <span className="muted" style={{ fontSize: '0.88rem' }}>
                {filteredOrders.length} of {orders.length} shown
              </span>
            </div>
            {orders.length === 0 ? (
              <p className="muted">
                No orders yet in this browser. Place a demo order from the shop and it will
                appear here — then you can move it through Received → Packed → Out for
                delivery → Delivered.
              </p>
            ) : filteredOrders.length === 0 ? (
              <p className="muted">
                No orders match that filter. Clear the search or choose another status.
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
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
                    {filteredOrders.map((o) => (
                      <tr key={o.id}>
                        <td>
                          <b>{o.number}</b>
                          <br />
                          <span className="muted">
                            {new Date(o.createdAt).toLocaleString('en-GH', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </td>
                        <td>
                          {o.name}
                          <br />
                          <span className="muted">{o.phone}</span>
                        </td>
                        <td>
                          {o.items.map((i) => (
                            <div key={i.productId + i.variant}>
                              {i.qty} × {i.name} ({i.variant})
                            </div>
                          ))}
                          <span className="muted">{o.deliveryLabel}</span>
                        </td>
                        <td>
                          <b>{formatGHS(o.total)}</b>
                          <br />
                          <span className="muted">{o.paymentLabel}</span>
                        </td>
                        <td>
                          <span
                            className={
                              'status-pill ' +
                              (o.status === 'Packed'
                                ? 'packed'
                                : o.status === 'Out for delivery'
                                  ? 'out'
                                  : o.status === 'Delivered'
                                    ? 'delivered'
                                    : o.status === 'Cancelled'
                                      ? 'cancelled'
                                      : '')
                            }
                          >
                            {o.status}
                          </span>
                        </td>
                        <td>
                          {NEXT_STATUS[o.status] && (
                            <button
                              className="btn btn-sm btn-primary"
                              onClick={() =>
                                advanceOrder(o.id, NEXT_STATUS[o.status] as Order['status'])
                              }
                            >
                              Mark {NEXT_STATUS[o.status]}
                            </button>
                          )}{' '}
                          <a
                            className="btn btn-sm btn-wa"
                            href={waLink(orderWaMessage(o))}
                            target="_blank"
                            rel="noreferrer"
                          >
                            WhatsApp
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'products' && (
          <div className="panel">
            <div style={{ overflowX: 'auto' }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Creator</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <Link href={'/product/' + p.id} style={{ fontWeight: 700 }}>
                          {p.name}
                        </Link>
                        <br />
                        <span className="muted">{p.category}</span>
                      </td>
                      <td>{p.creator}</td>
                      <td>
                        <b>{formatGHS(p.price)}</b> <span className="muted">{p.unit}</span>
                      </td>
                      <td>
                        <span
                          className={
                            'badge ' +
                            (p.stock === 'low' ? 'low' : p.stock === 'out' ? 'out' : '')
                          }
                        >
                          {STOCK_LABEL[p.stock]}
                        </span>
                      </td>
                      <td>
                        ★ {p.rating.toFixed(1)} ({p.reviews})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="note" style={{ marginTop: 12 }}>
              Stock levels are sample data in this demo. In a live shop they would update
              automatically when orders are placed.
            </p>
          </div>
        )}

        {tab === 'customers' && (
          <div className="panel">
            {customers.length === 0 ? (
              <p className="muted">
                No customers yet — customers appear here automatically from their orders,
                so the shop owns its customer list instead of renting it from a social
                feed.
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>WhatsApp</th>
                      <th>Orders</th>
                      <th>Total spent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.phone}>
                        <td>
                          <b>{c.name}</b>
                        </td>
                        <td>{c.phone}</td>
                        <td>{c.orders}</td>
                        <td>
                          <b>{formatGHS(c.spent)}</b>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

              </main>
    </>
  );
}
