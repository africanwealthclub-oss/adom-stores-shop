'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { Logo } from '../components/Logo';
import {
  PRODUCTS,
  MATERIAL_CATEGORIES,
  FASHION_CATEGORIES,
  PHOTOS,
  Dept,
  formatGHS,
  getProduct,
} from '../lib/data';

type DeptFilter = 'all' | Dept;
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export default function Home() {
  const [dept, setDept] = useState<DeptFilter>('all');
  const [cat, setCat] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('featured');

  const categories =
    dept === 'materials'
      ? MATERIAL_CATEGORIES
      : dept === 'fashion'
        ? FASHION_CATEGORIES
        : [...MATERIAL_CATEGORIES, ...FASHION_CATEGORIES];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (dept !== 'all' && p.dept !== dept) return false;
      if (cat !== 'All' && p.category !== cat) return false;
      if (inStockOnly && p.stock === 'out') return false;
      if (q && !(p.name + ' ' + p.category + ' ' + p.dept).toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'newest') list.sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
    return list;
  }, [dept, cat, query, inStockOnly, sort]);

  const newIn = PRODUCTS.filter((p) => p.isNew);
  const cement = getProduct('cement-50kg');
  const dress = getProduct('ankara-midi-dress');

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo store for Adom Stores, Accra. Prices in cedis. No real
        orders are taken here.
      </div>
      <Header onSearch={setQuery} />
      <main className="wrap" id="main">
        <section className="hero">
          <div className="hero-grid">
            <div>
              <span className="hero-eyebrow">Osu · Accra — Building Materials &amp; Fashion</span>
              <h1>
                Everything for the house <em>and</em> the wardrobe — with prices, in one place.
              </h1>
              <p>
                Building materials and fashion, from one Accra shop. <b>See the price, check
                the stock, order in minutes</b> — pay with MoMo or on delivery. No more
                “how much is this?” DMs.
              </p>
              <div className="hero-ctas">
                <a
                  href="#shop"
                  className="btn btn-primary"
                  onClick={() => {
                    setDept('materials');
                    setCat('All');
                  }}
                >
                  Shop materials
                </a>
                <a
                  href="#shop"
                  className="btn"
                  onClick={() => {
                    setDept('fashion');
                    setCat('All');
                  }}
                >
                  Shop fashion
                </a>
              </div>
              <div className="hero-trust">
                <span>
                  <b>Delivery:</b> same-day in Accra from GH₵25 · pickup free
                </span>
                <span>
                  <b>Payment:</b> MoMo or pay on delivery
                </span>
              </div>
            </div>
            <div className="hero-media">
              <img src={PHOTOS.hero} alt="Inside a busy Accra market shop" />
              {cement && (
                <Link href={'/product/' + cement.id} className="hero-card" aria-label={'View ' + cement.name}>
                  <img src={cement.photo} alt="" />
                  <span>
                    <b>{cement.name}</b>
                    <span>Fresh stock, stored dry</span>
                  </span>
                  <span className="hc-price">{formatGHS(cement.price)}</span>
                </Link>
              )}
            </div>
          </div>
          <div className="dept-tiles">
            <a
              href="#shop"
              className={'dept-tile' + (dept === 'materials' ? ' active' : '')}
              onClick={() => {
                setDept('materials');
                setCat('All');
              }}
            >
              {cement && <img src={cement.photo} alt="" loading="lazy" />}
              <span className="dt-body">
                <h2>Building Materials</h2>
                <p>Cement, steel, roofing, paint, tiles &amp; timber</p>
                <span className="tile-cta">Shop materials →</span>
              </span>
            </a>
            <a
              href="#shop"
              className={'dept-tile' + (dept === 'fashion' ? ' active' : '')}
              onClick={() => {
                setDept('fashion');
                setCat('All');
              }}
            >
              {dress && <img src={dress.photo} alt="" loading="lazy" />}
              <span className="dt-body">
                <h2>Fashion</h2>
                <p>Dresses, fabrics, accessories &amp; more</p>
                <span className="tile-cta">Shop fashion →</span>
              </span>
            </a>
          </div>
        </section>

        <section className="section" aria-labelledby="new-in-heading">
          <div className="section-head">
            <h2 id="new-in-heading">New In — this week</h2>
            <span>{newIn.length} new arrivals</span>
          </div>
          <div className="new-strip">
            {newIn.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section className="section" id="shop" aria-labelledby="shop-heading">
          <div className="section-head">
            <h2 id="shop-heading">Shop all products</h2>
            <span>{filtered.length} items</span>
          </div>
          <div className="filters" role="group" aria-label="Department">
            <button
              className={'chip' + (dept === 'all' ? ' dept-active' : '')}
              onClick={() => {
                setDept('all');
                setCat('All');
              }}
              aria-pressed={dept === 'all'}
            >
              All departments
            </button>
            <button
              className={'chip' + (dept === 'materials' ? ' dept-active' : '')}
              onClick={() => {
                setDept('materials');
                setCat('All');
              }}
              aria-pressed={dept === 'materials'}
            >
              Building Materials
            </button>
            <button
              className={'chip' + (dept === 'fashion' ? ' dept-active' : '')}
              onClick={() => {
                setDept('fashion');
                setCat('All');
              }}
              aria-pressed={dept === 'fashion'}
            >
              Fashion
            </button>
          </div>
          <div className="filter-row">
            <div className="filters" role="group" aria-label="Category">
              {['All', ...categories].map((c) => (
                <button
                  key={c}
                  className={'chip' + (cat === c ? ' active' : '')}
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="filter-tools">
              <button
                type="button"
                className="toggle"
                aria-pressed={inStockOnly}
                onClick={() => setInStockOnly((v) => !v)}
              >
                <span className="toggle-track" aria-hidden="true" />
                In stock only
              </button>
              <label className="muted" style={{ fontSize: '0.88rem', fontWeight: 600 }} htmlFor="sort-select">
                Sort by
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="newest">Newest first</option>
              </select>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="search-empty">
              <b>Nothing matches that search yet.</b>
              <p>Try a different word — “cement”, “dress”, “tiles” — or clear the filters.</p>
              <button
                className="btn"
                onClick={() => {
                  setQuery('');
                  setDept('all');
                  setCat('All');
                  setInStockOnly(false);
                }}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid">
              {filtered.map((p, i) => (
                <div key={p.id} className="card-enter" style={{ animationDelay: `${Math.min(i, 8) * 55}ms` }}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="panel panel-tint">
            <h2>How ordering works here</h2>
            <p className="muted" style={{ margin: '0 0 6px' }}>
              1. Find the item and see the price — no DM needed. &nbsp;2. Add to cart and
              check out with your name and phone. &nbsp;3. Pay with MoMo or on delivery, get
              an order number, and track it yourself: Received → Packed → Out for delivery
              → Delivered.
            </p>
            <p className="muted" style={{ margin: 0 }}>
              Buying in bulk for a project? Every building-materials product has a{' '}
              <b>“Request a bulk quote”</b> button next to the price — trade pricing stays
              flexible, without hiding the retail price.
            </p>
          </div>
        </section>

        <footer className="footer footer-dark">
          <div className="footer-brand">
            <Logo variant="dark" />
          </div>
          <p>
            <b>Adom Stores — Accra (SAMPLE demo).</b> Osu, Accra · WhatsApp +233 24 000 0000
            (sample number) · Prices in Ghana cedis.
          </p>
          <p>
            <Link href="/admin">Demo admin</Link> · <Link href="/customer">Demo customer</Link>
          </p>
        </footer>
      </main>
    </>
  );
}
