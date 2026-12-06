'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import {
  PRODUCTS,
  MATERIAL_CATEGORIES,
  FASHION_CATEGORIES,
  Dept,
} from '../lib/data';

type DeptFilter = 'all' | Dept;

export default function Home() {
  const [dept, setDept] = useState<DeptFilter>('all');
  const [cat, setCat] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories =
    dept === 'materials'
      ? MATERIAL_CATEGORIES
      : dept === 'fashion'
        ? FASHION_CATEGORIES
        : [...MATERIAL_CATEGORIES, ...FASHION_CATEGORIES];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (dept !== 'all' && p.dept !== dept) return false;
      if (cat !== 'All' && p.category !== cat) return false;
      if (q && !(p.name + ' ' + p.category + ' ' + p.dept).toLowerCase().includes(q)) return false;
      return true;
    });
  }, [dept, cat, query]);

  const newIn = PRODUCTS.filter((p) => p.isNew);

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo store for Adom Stores, Accra. Prices in cedis. No real
        orders are taken here.
      </div>
      <Header onSearch={setQuery} />
      <main className="wrap">
        <section className="hero">
          <h1>
            Everything for the house <em>and</em> the wardrobe — with prices, in one place.
          </h1>
          <p>
            Building materials and fashion, from one Accra shop. <b>See the price, check
            the stock, order in minutes</b> — pay with MoMo or on delivery. No more
            “how much is this?” DMs.
          </p>
          <div className="dept-tiles">
            <a
              href="#shop"
              className={'dept-tile mat' + (dept === 'materials' ? ' active' : '')}
              onClick={() => {
                setDept('materials');
                setCat('All');
              }}
            >
              <h2>Building Materials</h2>
              <p>Cement, steel, roofing, paint, tiles &amp; timber</p>
              <span className="tile-cta">Shop materials →</span>
            </a>
            <a
              href="#shop"
              className={'dept-tile fash' + (dept === 'fashion' ? ' active' : '')}
              onClick={() => {
                setDept('fashion');
                setCat('All');
              }}
            >
              <h2>Fashion</h2>
              <p>Dresses, fabrics, accessories &amp; more</p>
              <span className="tile-cta">Shop fashion →</span>
            </a>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>New In — this week</h2>
            <span>Permanent pages — share the link, it stays live</span>
          </div>
          <div className="new-strip">
            {newIn.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <section className="section" id="shop">
          <div className="section-head">
            <h2>Shop all products</h2>
            <span>{filtered.length} items</span>
          </div>
          <div className="filters">
            <button
              className={'chip' + (dept === 'all' ? ' dept-active' : '')}
              onClick={() => {
                setDept('all');
                setCat('All');
              }}
            >
              All departments
            </button>
            <button
              className={'chip' + (dept === 'materials' ? ' dept-active' : '')}
              onClick={() => {
                setDept('materials');
                setCat('All');
              }}
            >
              Building Materials
            </button>
            <button
              className={'chip' + (dept === 'fashion' ? ' dept-active' : '')}
              onClick={() => {
                setDept('fashion');
                setCat('All');
              }}
            >
              Fashion
            </button>
          </div>
          <div className="filters">
            {['All', ...categories].map((c) => (
              <button
                key={c}
                className={'chip' + (cat === c ? ' active' : '')}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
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
                }}
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="panel">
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

        <footer className="footer">
          <b>Adom Stores — Accra (SAMPLE demo).</b> Osu, Accra · WhatsApp +233 24 000 0000
          (sample number) · Prices in Ghana cedis. ·{' '}
          <Link href="/admin">Demo admin</Link> · <Link href="/customer">Demo customer</Link>
        </footer>
      </main>
    </>
  );
}
