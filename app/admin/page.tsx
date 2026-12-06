'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import { ORDER_STAGES, PRODUCTS, STOCK_LABEL, formatGHS } from '../../lib/data';
import {
  Order,
  QuoteRequest,
  advanceOrder,
  loadOrders,
  loadQuotes,
  orderWaMessage,
  waLink,
} from '../../lib/store';

const DEMO_EMAIL = 'demo@adomstores.com';
const DEMO_PASS = 'demo123';

type Tab = 'orders' | 'products' | 'customers' | 'quotes';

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
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);

  useEffect(() => {
    const load = () => {
      setOrders(loadOrders());
      setQuotes(loadQuotes());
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
        <main className="wrap">
          <div className="panel login-box">
            <h1 className="page-title" style={{ marginTop: 0 }}>Shop admin</h1>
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
      <main className="wrap">
        <h1 className="page-title">Adom Stores — admin</h1>
        <p className="page-sub">
          {orders.length} order(s) · {openOrders.length} still open ·{' '}
          {formatGHS(revenue)} in orders (sample data) · {quotes.length} bulk quote
          request(s)
        </p>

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
          <button className={tab === 'quotes' ? 'active' : ''} onClick={() => setTab('quotes')}>
            Quote requests ({quotes.length})
          </button>
        </div>

        {tab === 'orders' && (
          <div className="panel">
            {orders.length === 0 ? (
              <p className="muted">
                No orders yet in this browser. Place a demo order from the shop and it will
                appear here — then you can move it through Received → Packed → Out for
                delivery → Delivered.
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
                    {orders.map((o) => (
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
                    <th>Department</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Bulk quote</th>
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
                      <td>{p.dept === 'materials' ? 'Building Materials' : 'Fashion'}</td>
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
                      <td>{p.bulkQuote ? 'Yes' : '—'}</td>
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

        {tab === 'quotes' && (
          <div className="panel">
            {quotes.length === 0 ? (
              <p className="muted">
                No bulk quote requests yet. They arrive here when a customer taps
                “Request a bulk quote” on a building-materials product page.
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Customer</th>
                      <th>When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.map((q) => (
                      <tr key={q.id}>
                        <td>
                          <b>{q.productName}</b>
                        </td>
                        <td>{q.qty}</td>
                        <td>
                          {q.name}
                          <br />
                          <span className="muted">{q.phone}</span>
                        </td>
                        <td>
                          {new Date(q.createdAt).toLocaleString('en-GH', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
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
