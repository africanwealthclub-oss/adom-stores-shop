'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Logo } from '../../components/Logo';
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  CATEGORIES,
  CATEGORY_PHOTOS,
  PRODUCTS,
  formatGHS,
  type Product,
} from '../../lib/data';
import {
  adminStatusLabel,
  loadOrders,
  loadProducts,
  loadSettings,
  orderPaymentRef,
  removeProduct,
  saveSettings,
  setAdminStatus,
  upsertProduct,
  type AdminStatusLabel,
  type Order,
  type ShopSettings,
} from '../../lib/store';

type Section = 'overview' | 'orders' | 'products' | 'customers' | 'settings';

const NAV: { id: Section; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'orders', label: 'Orders' },
  { id: 'products', label: 'Products' },
  { id: 'customers', label: 'Customers' },
  { id: 'settings', label: 'Settings' },
];

const STATUS_OPTIONS: AdminStatusLabel[] = ['Pending', 'Paid', 'Out for delivery', 'Delivered', 'Cancelled'];

const PILL_CLASS: Record<AdminStatusLabel, string> = {
  Pending: 'pending',
  Paid: 'packed',
  'Out for delivery': 'out',
  Delivered: 'delivered',
  Cancelled: 'cancelled',
};

interface ProductForm {
  name: string;
  designer: string;
  category: string;
  price: string;
  fabric: string;
  stock: 'in' | 'low';
  description: string;
  photo: string;
  variants: string;
}

const EMPTY_FORM: ProductForm = {
  name: '',
  designer: '',
  category: 'Dresses',
  price: '',
  fabric: 'Ankara',
  stock: 'in',
  description: '',
  photo: '',
  variants: '',
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [section, setSection] = useState<Section>('overview');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Product | 'new' | null>(null);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [settings, setSettings] = useState<ShopSettings>(() => loadSettings());
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.sessionStorage.getItem('adom-admin') === '1') {
      setAuthed(true);
    }
    const refresh = () => {
      setOrders(loadOrders());
      setProducts(loadProducts());
      setSettings(loadSettings());
    };
    refresh();
    window.addEventListener('adom-store', refresh);
    return () => window.removeEventListener('adom-store', refresh);
  }, []);

  // Close the product form with Escape.
  useEffect(() => {
    if (!editing) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditing(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [editing]);

  const revenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((n, o) => n + o.total, 0),
    [orders],
  );
  const openOrders = orders.filter((o) => o.status !== 'Delivered' && o.status !== 'Cancelled');
  const customers = useMemo(() => {
    const map = new Map<string, { name: string; phone: string; address: string; orders: number; spent: number }>();
    for (const o of orders) {
      const found = map.get(o.phone);
      if (found) {
        found.orders += 1;
        found.spent += o.status === 'Cancelled' ? 0 : o.total;
        found.name = o.name;
        found.address = o.address;
      } else {
        map.set(o.phone, {
          name: o.name,
          phone: o.phone,
          address: o.address,
          orders: 1,
          spent: o.status === 'Cancelled' ? 0 : o.total,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.spent - a.spent);
  }, [orders]);
  const bestSellers = useMemo(() => {
    const map = new Map<string, { name: string; designer: string; qty: number; revenue: number }>();
    for (const o of orders) {
      if (o.status === 'Cancelled') continue;
      for (const item of o.items) {
        const found = map.get(item.productId);
        if (found) {
          found.qty += item.qty;
          found.revenue += item.price * item.qty;
        } else {
          map.set(item.productId, {
            name: item.name,
            designer: products.find((p) => p.id === item.productId)?.designer ?? '',
            qty: item.qty,
            revenue: item.price * item.qty,
          });
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [orders, products]);
  const lowStock = products.filter((p) => p.stock === 'low');
  const recentOrders = orders.slice(0, 5);
  const shownOrders = useMemo(() => {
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
    if (email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      window.sessionStorage.setItem('adom-admin', '1');
      setAuthed(true);
      setError('');
    } else {
      setError('That email or password does not match the store admin account.');
    }
  };

  const signOut = () => {
    window.sessionStorage.removeItem('adom-admin');
    setAuthed(false);
  };

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setFormError('');
    setEditing('new');
  };

  const openEdit = (p: Product) => {
    setForm({
      name: p.name,
      designer: p.designer,
      category: p.category,
      price: String(p.price),
      fabric: p.fabric,
      stock: p.stock,
      description: p.description,
      photo: p.photo,
      variants: (p.variants ?? []).join(', '),
    });
    setFormError('');
    setEditing(p);
  };

  const saveProductForm = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(form.price);
    if (!form.name.trim() || !form.designer.trim() || !Number.isFinite(price) || price <= 0) {
      setFormError('Give the product a name, a designer and a price above GH₵0.');
      return;
    }
    const variants = form.variants.split(',').map((v) => v.trim()).filter(Boolean);
    const base: Product = {
      id:
        editing !== 'new' && editing
          ? editing.id
          : form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString(36),
      name: form.name.trim(),
      category: form.category,
      audience: 'unisex',
      designer: form.designer.trim(),
      fabric: form.fabric.trim() || 'Ankara',
      price,
      unit: 'each',
      stock: form.stock,
      badge: editing !== 'new' && editing ? editing.badge : null,
      variants: variants.length > 0 ? variants : undefined,
      variantLabel: variants.length > 0 ? 'Size' : undefined,
      description: form.description.trim(),
      specs: [
        ['Fabric', form.fabric.trim() || 'Ankara'],
        ['Made by', `${form.designer.trim()}, Accra`],
      ],
      photo: form.photo.trim() || CATEGORY_PHOTOS[form.category] || PRODUCTS[0].photo,
      photo2: editing !== 'new' && editing ? editing.photo2 : undefined,
    };
    upsertProduct(base);
    setEditing(null);
  };

  const deleteProduct = (p: Product) => {
    if (window.confirm(`Remove “${p.name}” from the shop?`)) {
      removeProduct(p.id);
    }
  };

  const saveSettingsForm = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(settings);
    setSettingsSaved(true);
    window.setTimeout(() => setSettingsSaved(false), 2500);
  };

  if (!authed) {
    return (
      <main className="admin-login-page">
        <div className="panel login-box">
          <Logo />
          <h1 className="page-title" style={{ marginTop: 12 }}>Shop admin</h1>
          <p className="page-sub">Sign in to manage orders, products and customers.</p>
          <form onSubmit={login}>
            <div className="field">
              <label htmlFor="admin-email">Email</label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                placeholder={ADMIN_EMAIL}
              />
            </div>
            <div className="field">
              <label htmlFor="admin-pass">Password</label>
              <input
                id="admin-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary btn-block">
              Sign in
            </button>
          </form>
          <p className="admin-note">Store admin account — your session is saved in this browser.</p>
        </div>
      </main>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin navigation">
        <div className="admin-brand">
          <Logo dark />
          <span className="admin-brand-sub">SHOP ADMIN</span>
        </div>
        <nav>
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`admin-nav-btn${section === n.id ? ' active' : ''}`}
              aria-current={section === n.id ? 'page' : undefined}
              onClick={() => setSection(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="admin-side-foot">
          <Link href="/" className="admin-side-link">← View shop</Link>
          <button type="button" className="admin-side-link" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="admin-main" id="main">
        <nav className="admin-mobile-nav" aria-label="Admin sections">
          {NAV.map((n) => (
            <button
              key={n.id}
              type="button"
              className={section === n.id ? 'active' : ''}
              onClick={() => setSection(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>

        {section === 'overview' && (
          <>
            <h1 className="page-title">Overview</h1>
            <p className="page-sub">Today at {settings.shopName} — orders, revenue and best sellers.</p>
            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">Orders</div>
                <div className="kpi-value">{orders.length}</div>
                <div className="kpi-sub">{openOrders.length} open · {orders.filter((o) => o.status === 'Delivered').length} delivered</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Revenue</div>
                <div className="kpi-value">{formatGHS(revenue)}</div>
                <div className="kpi-sub">Excluding cancelled</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Products</div>
                <div className="kpi-value">{products.length}</div>
                <div className="kpi-sub">Across {new Set(products.map((p) => p.category)).size} categories</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Customers</div>
                <div className="kpi-value">{customers.length}</div>
                <div className="kpi-sub">From orders placed</div>
              </div>
            </div>

            <div className="admin-two-col">
              <section className="panel" aria-label="Best sellers">
                <h2>Best sellers</h2>
                {bestSellers.length === 0 ? (
                  <p className="note">No sales yet — best sellers will show here once orders come in.</p>
                ) : (
                  <ul className="admin-list">
                    {bestSellers.map((b, i) => (
                      <li key={b.name}>
                        <span>
                          <b>{i + 1} · {b.name}</b>
                          {b.designer && <span className="muted"> — {b.designer}</span>}
                        </span>
                        <span className="muted">{b.qty} sold · {formatGHS(b.revenue)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section className="panel" aria-label="Recent orders">
                <h2>Recent orders</h2>
                {recentOrders.length === 0 ? (
                  <p className="note">No orders yet — place an order from the shop and it will appear here.</p>
                ) : (
                  <ul className="admin-list">
                    {recentOrders.map((o) => (
                      <li key={o.id}>
                        <span>
                          <b>{o.number}</b> · {o.name}
                        </span>
                        <span className="muted">{formatGHS(o.total)} · {adminStatusLabel(o.status)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>

            <section className="panel" aria-label="Needs attention" style={{ marginTop: 16 }}>
              <h2>Needs attention</h2>
              {openOrders.length === 0 && lowStock.length === 0 ? (
                <p className="note">Nothing needs attention — no open orders and no low-stock pieces.</p>
              ) : (
                <p>
                  {openOrders.length > 0 && `${openOrders.length} order${openOrders.length === 1 ? ' is' : 's are'} waiting to be packed or delivered. `}
                  {lowStock.length > 0 && `${lowStock.length} product${lowStock.length === 1 ? ' is' : 's are'} low on stock (${lowStock.map((p) => p.name).join(', ')}).`}
                </p>
              )}
            </section>
          </>
        )}

        {section === 'orders' && (
          <>
            <h1 className="page-title">Orders</h1>
            <p className="page-sub">Every order from checkout — change the status when it moves.</p>
            <div className="admin-filters">
              <div className="header-search">
                <input
                  type="search"
                  placeholder="Search order, name or phone…"
                  aria-label="Search orders"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
            </div>
            {shownOrders.length === 0 ? (
              <div className="panel empty">
                <h2>No orders yet</h2>
                <p>Place an order from the shop — it will appear here right away.</p>
                <Link className="btn btn-primary" href="/">
                  Go to the shop
                </Link>
              </div>
            ) : (
              <div className="panel admin-table-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Customer</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shownOrders.map((o) => (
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
                          {o.paymentLabel}
                          <br />
                          <span className="muted">{orderPaymentRef(o)}</span>
                        </td>
                        <td>
                          <select
                            className="admin-status-select"
                            aria-label={`Status for order ${o.number}`}
                            value={adminStatusLabel(o.status)}
                            onChange={(e) => setAdminStatus(o.id, e.target.value as AdminStatusLabel)}
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <span className={`status-pill ${PILL_CLASS[adminStatusLabel(o.status)]}`} style={{ marginLeft: 8 }}>
                            {adminStatusLabel(o.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {section === 'products' && (
          <>
            <div className="admin-page-head">
              <div>
                <h1 className="page-title">Products</h1>
                <p className="page-sub">{products.length} pieces — add, edit or remove. Changes save in this browser.</p>
              </div>
              <button type="button" className="btn btn-primary" onClick={openAdd}>
                + Add product
              </button>
            </div>
            <div className="panel admin-table-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Designer</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <span className="admin-product-cell">
                          <span className="admin-thumb">
                            <img src={p.photo} alt="" loading="lazy" />
                          </span>
                          <Link href={`/product/${p.id}`}><b>{p.name}</b></Link>
                        </span>
                      </td>
                      <td>{p.category}</td>
                      <td>{p.designer}</td>
                      <td><b>{formatGHS(p.price)}</b></td>
                      <td>{p.stock === 'low' ? 'Only a few left' : 'In stock'}</td>
                      <td>
                        <button type="button" className="link-btn" onClick={() => openEdit(p)}>
                          Edit
                        </button>{' '}
                        ·{' '}
                        <button type="button" className="link-btn" onClick={() => deleteProduct(p)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {section === 'customers' && (
          <>
            <h1 className="page-title">Customers</h1>
            <p className="page-sub">Built from orders — who buys, where they are, what they spend.</p>
            {customers.length === 0 ? (
              <div className="panel empty">
                <h2>No customers yet</h2>
                <p>Customers appear here once their first order is placed.</p>
                <Link className="btn btn-primary" href="/">
                  Go to the shop
                </Link>
              </div>
            ) : (
              <div className="panel admin-table-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Phone</th>
                      <th>Location</th>
                      <th>Orders</th>
                      <th>Total spent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c) => (
                      <tr key={c.phone}>
                        <td><b>{c.name}</b></td>
                        <td>{c.phone}</td>
                        <td>{c.address}</td>
                        <td><b>{c.orders}</b></td>
                        <td><b>{formatGHS(c.spent)}</b></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {section === 'settings' && (
          <>
            <h1 className="page-title">Settings</h1>
            <p className="page-sub">Shop details, delivery fees and payment methods. Saved in this browser.</p>
            <form onSubmit={saveSettingsForm}>
              <div className="admin-two-col">
                <section className="panel" aria-label="Shop">
                  <h2>Shop</h2>
                  <div className="field">
                    <label htmlFor="set-name">Shop name</label>
                    <input
                      id="set-name"
                      value={settings.shopName}
                      onChange={(e) => setSettings({ ...settings, shopName: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="set-address">Address</label>
                    <input
                      id="set-address"
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="set-whatsapp">WhatsApp</label>
                    <input
                      id="set-whatsapp"
                      value={settings.whatsapp}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                    />
                  </div>
                </section>
                <section className="panel" aria-label="Delivery">
                  <h2>Delivery</h2>
                  <div className="field">
                    <label htmlFor="set-accra">Accra fee (GH₵)</label>
                    <input
                      id="set-accra"
                      type="number"
                      min={0}
                      value={settings.accraFee}
                      onChange={(e) => setSettings({ ...settings, accraFee: Number(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="set-nationwide">Nationwide fee (GH₵)</label>
                    <input
                      id="set-nationwide"
                      type="number"
                      min={0}
                      value={settings.nationwideFee}
                      onChange={(e) => setSettings({ ...settings, nationwideFee: Number(e.target.value) || 0 })}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="set-free">Free in Accra over (GH₵)</label>
                    <input
                      id="set-free"
                      type="number"
                      min={0}
                      value={settings.freeAccraOver}
                      onChange={(e) => setSettings({ ...settings, freeAccraOver: Number(e.target.value) || 0 })}
                    />
                  </div>
                </section>
              </div>
              <section className="panel" aria-label="Payment methods" style={{ marginTop: 16 }}>
                <h2>Payment methods</h2>
                <div className="admin-pay-toggles">
                  {(
                    [
                      ['momo', 'MTN MoMo'],
                      ['telecel', 'Telecel Cash'],
                      ['card', 'Card (Visa / Mastercard)'],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="admin-check">
                      <input
                        type="checkbox"
                        checked={settings.payments[key]}
                        onChange={(e) =>
                          setSettings({ ...settings, payments: { ...settings.payments, [key]: e.target.checked } })
                        }
                      />
                      <b>{label}</b>
                    </label>
                  ))}
                </div>
                <p className="note">Unticking a method hides it at checkout.</p>
              </section>
              <div style={{ marginTop: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                <button type="submit" className="btn btn-primary">
                  Save settings
                </button>
                {settingsSaved && <span className="admin-saved" role="status">Saved ✓</span>}
              </div>
            </form>
          </>
        )}
      </main>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-label={editing === 'new' ? 'Add product' : 'Edit product'}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <h2>{editing === 'new' ? 'Add product' : `Edit — ${editing.name}`}</h2>
              <button type="button" className="icon-btn" onClick={() => setEditing(null)} aria-label="Close">
                ×
              </button>
            </div>
            <form onSubmit={saveProductForm}>
              <div className="field">
                <label htmlFor="pf-name">Name *</label>
                <input id="pf-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoFocus />
              </div>
              <div className="field">
                <label htmlFor="pf-designer">Designer *</label>
                <input id="pf-designer" value={form.designer} onChange={(e) => setForm({ ...form, designer: e.target.value })} />
              </div>
              <div className="admin-form-grid">
                <div className="field">
                  <label htmlFor="pf-category">Category</label>
                  <select id="pf-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="pf-price">Price (GH₵) *</label>
                  <input
                    id="pf-price"
                    type="number"
                    min={0}
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
              </div>
              <div className="admin-form-grid">
                <div className="field">
                  <label htmlFor="pf-fabric">Fabric</label>
                  <input id="pf-fabric" value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="pf-stock">Stock</label>
                  <select id="pf-stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value as 'in' | 'low' })}>
                    <option value="in">In stock</option>
                    <option value="low">Only a few left</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="pf-variants">Variants (comma-separated, optional)</label>
                <input
                  id="pf-variants"
                  value={form.variants}
                  onChange={(e) => setForm({ ...form, variants: e.target.value })}
                  placeholder="S, M, L, XL"
                />
              </div>
              <div className="field">
                <label htmlFor="pf-photo">Photo URL (optional — defaults to a category photo)</label>
                <input id="pf-photo" value={form.photo} onChange={(e) => setForm({ ...form, photo: e.target.value })} />
              </div>
              <div className="field">
                <label htmlFor="pf-desc">Description</label>
                <textarea
                  id="pf-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              {formError && <p className="field-error" role="alert">{formError}</p>}
              <button type="submit" className="btn btn-primary btn-block">
                {editing === 'new' ? 'Add product' : 'Save changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
