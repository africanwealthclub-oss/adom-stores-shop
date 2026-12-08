'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { IconArrowRight, IconShieldCheck, IconTruck, IconWallet, IconGeo } from './icons';
import { CATEGORIES, CATEGORY_PHOTOS, PHOTOS, PRODUCTS, REVIEWS, type Product } from '../lib/data';
import { loadProducts } from '../lib/store';
import ProductCard from './ProductCard';

const TRENDING_IDS = ['ankara-dress', 'kente-cloth', 'smock', 'headwrap'];

export default function HomeShop({
  initialCat = 'All',
  initialQuery = '',
  initialDesigner = null,
}: {
  initialCat?: string;
  initialQuery?: string;
  initialDesigner?: string | null;
}) {
  const [cat, setCat] = useState<string>(initialCat);
  const [designer, setDesigner] = useState<string | null>(initialDesigner);
  const [query, setQuery] = useState(initialQuery);
  const [catalogue, setCatalogue] = useState<Product[]>(PRODUCTS);
  const shopRef = useRef<HTMLDivElement>(null);

  // Admin edits (add/edit/remove) live in localStorage — pick them up here.
  useEffect(() => {
    const refresh = () => setCatalogue(loadProducts());
    refresh();
    window.addEventListener('adom-store', refresh);
    return () => window.removeEventListener('adom-store', refresh);
  }, []);

  const filtered = useMemo(() => {
    let list = catalogue;
    if (cat !== 'All') {
      if (cat === 'New') list = list.filter((p) => p.badge === 'New In');
      else if (cat === 'Kente') list = list.filter((p) => p.fabric === 'Kente' || p.category === 'Kente');
      else list = list.filter((p) => p.category === cat);
    }
    if (designer) list = list.filter((p) => p.designer === designer);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.designer.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }
    return list;
  }, [cat, designer, query, catalogue]);

  const trending = TRENDING_IDS.map((id) => catalogue.find((p) => p.id === id)!).filter(Boolean);

  const pickCat = (c: string) => {
    setCat(c);
    setDesigner(null);
    shopRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const tiles = [
    { label: 'Dresses', cat: 'Dresses' },
    { label: 'Kente', cat: 'Kente' },
    { label: 'Smocks', cat: 'Smocks' },
    { label: 'Fabrics', cat: 'Fabrics' },
    { label: 'Headwraps', cat: 'Headwraps' },
    { label: 'Accessories', cat: 'Accessories' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-new">
        <img src={PHOTOS.hero} alt="Woman in a colourful Ankara dress on a staircase with African art" />
        <div className="hero-new-shade" aria-hidden="true" />
        <div className="wrap hero-new-copy">
          <span className="hero-eyebrow">Accra · Made by hand</span>
          <h1>Wear the story of Africa.</h1>
          <p>Ankara, Kente &amp; smocks — made in Accra, delivered across Ghana.</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#shop" style={{ borderRadius: 999, padding: '13px 26px' }}>
              Shop New In
            </a>
            <a className="btn btn-light" href="#story" style={{ borderRadius: 999, padding: '13px 26px' }}>
              Meet the makers
            </a>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="wrap section" aria-label="Shop by category">
        <div className="section-head">
          <h2>Shop by category</h2>
        </div>
        <div className="cat-tiles">
          {tiles.map((t) => (
            <button key={t.label} type="button" className="cat-tile" onClick={() => pickCat(t.cat)}>
              <img src={CATEGORY_PHOTOS[t.label]} alt={t.label} loading="lazy" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="wrap section" aria-label="Trending now">
        <div className="section-head">
          <h2>Trending now</h2>
          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault();
              pickCat('All');
            }}
          >
            View all <IconArrowRight size={14} />
          </a>
        </div>
        <div className="grid">
          {trending.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Shop / filters */}
      <section className="wrap section" id="shop" ref={shopRef} aria-label="Shop all">
        <div className="section-head">
          <h2>{designer ? `By ${designer}` : cat === 'All' ? 'Shop all' : cat}</h2>
          <span>
            {filtered.length} piece{filtered.length === 1 ? '' : 's'}
          </span>
        </div>
        {query && (
          <p className="section-sub">
            Results for “{query}” —{' '}
            <button type="button" className="link-btn" onClick={() => setQuery('')}>
              clear search
            </button>
          </p>
        )}
        <div className="filters" role="group" aria-label="Filter by category">
          {['All', 'New', ...CATEGORIES].map((c) => (
            <button
              key={c}
              type="button"
              className={`chip${cat === c && !designer ? ' active' : ''}`}
              onClick={() => pickCat(c)}
              aria-pressed={cat === c && !designer}
            >
              {c === 'New' ? 'New In' : c}
            </button>
          ))}
          {designer && (
            <button type="button" className="chip active" onClick={() => setDesigner(null)}>
              {designer} ×
            </button>
          )}
        </div>
        {filtered.length === 0 ? (
          <div className="empty">
            <h2>Nothing matches that yet</h2>
            <p>Try another category, or browse the full shop.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setCat('All');
                setDesigner(null);
                setQuery('');
              }}
            >
              Show everything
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

      {/* Featured designer */}
      <section className="story-band" id="story">
        <div className="wrap story-grid">
          <img src={PHOTOS.story} alt="Two women in elegant dresses on a staircase" loading="lazy" />
          <div>
            <span className="hero-eyebrow">Featured designer</span>
            <h2>Meet Ama Serwaa</h2>
            <p>
              Ama cuts every Ankara dress by hand in her Osu studio. Bold prints, clean lines,
              made to be worn — not kept for best.
            </p>
            <ul className="story-list">
              <li>Every piece cut and sewn in Accra</li>
              <li>Real fabric names on every product — no mystery cloth</li>
              <li>Easy exchanges if the size is wrong</li>
            </ul>
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setDesigner('Ama Serwaa');
                setCat('All');
                shopRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Visit Ama&apos;s shop <IconArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section className="lookbook" id="designers">
        <img src={PHOTOS.lookbook} alt="Two women in vibrant traditional clothing outdoors" loading="lazy" />
        <div className="lookbook-copy">
          <span className="hero-eyebrow">Lookbook</span>
          <h2>The Harmattan Edit</h2>
          <p>New In — dresses, smocks &amp; fabrics for the season.</p>
          <button type="button" className="btn btn-light" onClick={() => pickCat('New')} style={{ borderRadius: 999 }}>
            Shop New In
          </button>
        </div>
      </section>

      {/* Trust strip */}
      <div className="wrap trust-strip" role="list">
        <span role="listitem">
          <b><IconShieldCheck size={18} /> Buyer protection</b>
          <br />Every order protected
        </span>
        <span role="listitem">
          <b><IconArrowRight size={18} /> Easy exchanges</b>
          <br />Swap sizes in 7 days
        </span>
        <span role="listitem">
          <b><IconTruck size={18} /> Fast delivery</b>
          <br />Accra 1–2 days · Nationwide 3–5
        </span>
        <span role="listitem">
          <b><IconWallet size={18} /> MoMo &amp; card</b>
          <br />MTN MoMo, Telecel Cash, card
        </span>
      </div>

      {/* Reviews */}
      <section className="wrap section" aria-label="What shoppers say">
        <div className="section-head">
          <h2>What shoppers say</h2>
        </div>
        <div className="review-grid">
          {REVIEWS.slice(0, 3).map((r) => (
            <figure className="review-card" key={r.name + r.text.slice(0, 12)}>
              <blockquote>“{r.text}”</blockquote>
              <figcaption>
                <b>{r.name}</b>
                <span>{r.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="note" style={{ marginTop: 12 }}>
          <IconGeo size={14} /> Visit the shop — Osu, Accra. Open Monday to Saturday, 9am to 6pm.
        </p>
      </section>
    </>
  );
}
