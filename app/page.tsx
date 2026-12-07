'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { Logo } from '../components/Logo';
import {
  CREATORS,
  FABRICS,
  FASHION_CATEGORIES,
  PHOTOS,
  PRESS_LOGOS,
  PRODUCTS,
  REVIEWS,
  formatGHS,
  getProduct,
} from '../lib/data';
import { loadWishlist } from '../lib/store';

type Sort = 'featured' | 'popular' | 'newest' | 'price-asc' | 'price-desc';

const CATEGORY_TILES = [
  { label: 'Ankara dresses', filter: 'dresses', photo: PRODUCTS[0].photo },
  { label: 'Kente', filter: 'kente', photo: PRODUCTS[1].photo },
  { label: 'Smocks', filter: 'smocks', photo: PRODUCTS[6].photo },
  { label: 'Fabrics', filter: 'fabrics', photo: PRODUCTS[7].photo },
  { label: 'Headwraps', filter: 'headwraps', photo: PRODUCTS[11].photo },
  { label: "Men's wear", filter: 'men', photo: PRODUCTS[13].photo },
  { label: 'Accessories', filter: 'accessories', photo: PRODUCTS[2].photo },
];

function applyFilter(p: (typeof PRODUCTS)[number], filter: string): boolean {
  switch (filter) {
    case 'new': return !!p.isNew;
    case 'sale': return !!p.compareAt;
    case 'women': return p.audience === 'women' || p.audience === 'unisex';
    case 'men': return p.audience === 'men' || p.audience === 'unisex';
    case 'fabrics': return p.category === 'Fabrics';
    case 'dresses': return p.category === 'Dresses';
    case 'kente': return p.fabric === 'Kente';
    case 'smocks': return p.fabric === 'Smock cotton';
    case 'headwraps': return p.category === 'Headwraps';
    case 'accessories': return p.category === 'Accessories';
    case 'collections': return true;
    default: return true;
  }
}

export default function Home() {
  const [preset, setPreset] = useState('');
  const [cat, setCat] = useState('All');
  const [fabric, setFabric] = useState('All');
  const [size, setSize] = useState('All');
  const [priceBand, setPriceBand] = useState('All');
  const [query, setQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [wishOnly, setWishOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('featured');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const f = params.get('filter') ?? '';
    if (f) setPreset(f);
    const onFilter = (e: Event) => setPreset((e as CustomEvent<string>).detail);
    window.addEventListener('adom-filter', onFilter);
    return () => window.removeEventListener('adom-filter', onFilter);
  }, []);

  useEffect(() => {
    if (preset === 'wishlist') setWishOnly(true);
    else if (preset) setWishOnly(false);
  }, [preset]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const wish = loadWishlist();
    const list = PRODUCTS.filter((p) => {
      if (preset && preset !== 'collections' && preset !== 'wishlist' && !applyFilter(p, preset)) return false;
      if (cat !== 'All' && p.category !== cat) return false;
      if (fabric !== 'All' && p.fabric !== fabric) return false;
      if (size !== 'All' && !(p.variants ?? []).includes(size)) return false;
      if (priceBand === 'under-150' && p.price >= 150) return false;
      if (priceBand === '150-300' && (p.price < 150 || p.price > 300)) return false;
      if (priceBand === 'over-300' && p.price <= 300) return false;
      if (inStockOnly && p.stock === 'out') return false;
      if (wishOnly && !wish.includes(p.id)) return false;
      if (q && !(p.name + ' ' + p.category + ' ' + p.fabric + ' ' + p.creator).toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'popular') list.sort((a, b) => b.reviews - a.reviews);
    if (sort === 'newest') list.sort((a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false));
    return list;
  }, [preset, cat, fabric, size, priceBand, query, inStockOnly, wishOnly, sort]);

  const newIn = PRODUCTS.filter((p) => p.isNew);
  const trending = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews).slice(0, 8);
  const saleCount = PRODUCTS.filter((p) => p.compareAt).length;

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo African fashion boutique, Accra. Prices in cedis. No real
        orders are taken here.
      </div>
      <Header onSearch={setQuery} />
      <main id="main">
        {/* 3. Hero — full-bleed editorial photo */}
        <section className="hero-new" aria-label="Featured collection">
          <img src={PHOTOS.hero} alt="Woman in a colourful Ankara outfit, smiling outdoors" />
          <div className="hero-new-shade" aria-hidden="true" />
          <div className="wrap hero-new-copy">
            <span className="hero-eyebrow">Accra · Made in Africa</span>
            <h1>Wear Africa.<br />Made in Accra.</h1>
            <p>
              Ankara dresses, handwoven Kente and northern smocks — made by Ghanaian
              creators, priced in cedis, delivered today. No DM needed to see the price.
            </p>
            <div className="hero-ctas">
              <a href="#shop" className="btn btn-primary">Shop New In</a>
              <a href="#collections" className="btn btn-light">Shop the Ankara Edit</a>
            </div>
            <div className="press-logos" aria-label="As featured in">
              {PRESS_LOGOS.map((p) => (
                <span key={p}>{p}</span>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Category / collection tiles */}
        <section className="wrap section" id="collections" aria-label="Shop by collection">
          <div className="section-head">
            <h2>Shop by collection</h2>
            <p className="section-sub">Seven collections, one shop in Osu.</p>
          </div>
          <div className="cat-tiles">
            {CATEGORY_TILES.map((t) => (
              <button
                key={t.label}
                type="button"
                className="cat-tile"
                onClick={() => {
                  setPreset(t.filter);
                  setCat('All');
                  document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <img src={t.photo} alt="" loading="lazy" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 5. Trending Now — the core grid */}
        <section className="wrap section" aria-label="Trending now">
          <div className="section-head">
            <h2>Trending now</h2>
            <p className="section-sub">What Accra is buying this week — most reviewed first.</p>
          </div>
          <div className="grid">
            {trending.map((p, i) => (
              <div key={p.id} className="card-enter" style={{ animationDelay: `${Math.min(i, 8) * 55}ms` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>

        {/* 6. Featured designer / brand story */}
        <section className="story-band" aria-label="Meet the creators">
          <div className="wrap story-grid">
            <img src={PHOTOS.story} alt="Ghanaian women in traditional attire at a celebration" loading="lazy" />
            <div>
              <span className="hero-eyebrow">Meet the African creators behind every piece</span>
              <h2>Made in Africa, by the people who wear it.</h2>
              <p>
                Every piece is made by a Ghanaian creator — weavers in Bonwire, tailors in
                Osu, bead makers in Krobo. When you buy, the creator is named on the piece
                and paid fairly. No middleman mark-up hidden in the price.
              </p>
              <ul className="story-list">
                <li><b>{CREATORS.length} creators</b> — named on every product page</li>
                <li><b>Handwoven Kente</b> from Bonwire, woven to order</li>
                <li><b>Made in Accra</b> — dresses cut and sewn in Osu</li>
              </ul>
              <a href="#shop" className="btn btn-primary" onClick={() => setPreset('')}>
                Shop creator-made pieces
              </a>
            </div>
          </div>
        </section>

        {/* 7. Editorial / lookbook banner */}
        <section className="lookbook" aria-label="The Ankara Edit lookbook">
          <img src={PHOTOS.lookbook} alt="Two women in vibrant African dresses at night" loading="lazy" />
          <div className="lookbook-copy">
            <span className="hero-eyebrow">The Ankara Edit</span>
            <h2>Bold prints, easy fits.</h2>
            <p>Shop the look for weddings, church and Fridays.</p>
            <a href="#shop" className="btn btn-light" onClick={() => setPreset('dresses')}>
              Shop the Look
            </a>
          </div>
        </section>

        {/* 8. Trust & service strip */}
        <section className="wrap trust-strip" aria-label="Why shop with Adom">
          <span><b>★ 4.8</b> — customer reviews</span>
          <span><b>Buyer protection</b> on every order</span>
          <span><b>Worldwide delivery</b> from Accra</span>
          <span><b>Easy returns</b> — 3 days, unused items</span>
        </section>

        {/* Shop with filters */}
        <section className="wrap section" id="shop" aria-label="Shop all fashion">
          <div className="section-head">
            <h2>{wishOnly ? 'Your wishlist' : preset === 'sale' ? 'Sale' : preset === 'new' ? 'New In' : 'Shop all fashion'}</h2>
            <p className="section-sub">
              {filtered.length} of {PRODUCTS.length} pieces
              {saleCount > 0 && preset !== 'sale' ? ` · ${saleCount} on sale` : ''}
              {preset ? ' · ' : ''}
              {preset && (
                <button type="button" className="link-btn" onClick={() => { setPreset(''); setWishOnly(false); }}>
                  Clear filter ✕
                </button>
              )}
            </p>
          </div>
          <div className="filters" role="group" aria-label="Filter products">
            <div className="filter-row">
              <label>
                Category
                <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category">
                  <option>All</option>
                  {FASHION_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
              <label>
                Fabric
                <select value={fabric} onChange={(e) => setFabric(e.target.value)} aria-label="Filter by fabric">
                  <option>All</option>
                  {FABRICS.map((f) => <option key={f}>{f}</option>)}
                </select>
              </label>
              <label>
                Size
                <select value={size} onChange={(e) => setSize(e.target.value)} aria-label="Filter by size">
                  <option>All</option>
                  {['S', 'M', 'L', 'XL', 'XXL', '37', '38', '39', '40', '41', '42'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label>
                Price
                <select value={priceBand} onChange={(e) => setPriceBand(e.target.value)} aria-label="Filter by price">
                  <option value="All">All prices</option>
                  <option value="under-150">Under GH₵150</option>
                  <option value="150-300">GH₵150 – GH₵300</option>
                  <option value="over-300">Over GH₵300</option>
                </select>
              </label>
              <label>
                Sort by
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label="Sort products">
                  <option value="featured">Featured</option>
                  <option value="popular">Most popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </label>
              <label className="toggle">
                <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
                In stock only
              </label>
            </div>
          </div>
          {filtered.length === 0 ? (
            <div className="panel empty">
              <h2>Nothing matches those filters.</h2>
              <p>Try a different size or fabric — or clear the filters to see everything.</p>
              <button className="btn btn-primary" onClick={() => { setCat('All'); setFabric('All'); setSize('All'); setPriceBand('All'); setPreset(''); setWishOnly(false); setQuery(''); }}>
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

        {/* New In strip */}
        <section className="wrap section" aria-label="New in">
          <div className="section-head">
            <h2>New In</h2>
            <p className="section-sub">Fresh stock, just in from the makers.</p>
          </div>
          <div className="grid">
            {newIn.slice(0, 4).map((p, i) => (
              <div key={p.id} className="card-enter" style={{ animationDelay: `${i * 55}ms` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>

        {/* 9. Reviews + Shop the Gram + newsletter */}
        <section className="wrap section" aria-label="What customers say">
          <div className="section-head">
            <h2>What customers say</h2>
            <p className="section-sub">Real orders, real words — 4.8 out of 5 from customer reviews.</p>
          </div>
          <div className="review-grid">
            {REVIEWS.slice(0, 4).map((r) => {
              const p = getProduct(r.productId);
              return (
                <figure className="review-card" key={r.name + r.productId}>
                  <blockquote>“{r.text}”</blockquote>
                  <figcaption>
                    <b>{r.name}</b> · {r.date}
                    <span className="rating">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                    {p && <span className="review-product">bought the {p.name}</span>}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <section className="wrap section" aria-label="Shop the Gram">
          <div className="section-head">
            <h2>Shop the Gram</h2>
            <p className="section-sub">Styled looks from our customers — tap a look to shop it.</p>
          </div>
          <div className="gram-grid">
            {[
              { p: getProduct('ankara-midi-dress'), img: PHOTOS.hero },
              { p: getProduct('smock-fugu'), img: PRODUCTS[6].photo },
              { p: getProduct('ankara-maxi-gown'), img: PRODUCTS[9].photo },
              { p: getProduct('mens-agbada'), img: PRODUCTS[13].photo },
            ].map((g) => g.p && (
              <Link key={g.p.id} href={'/product/' + g.p.id} className="gram-tile">
                <img src={g.img} alt={'Shop the look: ' + g.p.name} loading="lazy" />
                <span>{g.p.name} · {formatGHS(g.p.price)}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="newsletter" aria-label="Newsletter signup">
          <div className="wrap newsletter-inner">
            <h2>Get 10% off your first order</h2>
            <p>Join the list for new drops and restocks. No spam, one email a week.</p>
            {subscribed ? (
              <p className="news-done" role="status">Thank you — your 10% code is on its way to {email}.</p>
            ) : (
              <form
                className="news-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email.includes('@')) setSubscribed(true);
                }}
              >
                <label htmlFor="news-email" className="sr-only">Email address</label>
                <input
                  id="news-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                />
                <button type="submit" className="btn btn-primary">Join</button>
              </form>
            )}
          </div>
        </section>

        {/* 10. Footer */}
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div>
              <Logo variant="dark" />
              <p>African fashion, made in Accra. Ankara dresses, Kente, smocks and fabrics — priced in cedis, delivered today.</p>
              <p className="muted">Osu, Accra · WhatsApp +233 24 000 0000 (sample number)</p>
            </div>
            <nav aria-label="Shop">
              <h3>Shop</h3>
              <a href="#shop">New In</a>
              <a href="#shop">Women</a>
              <a href="#shop">Men</a>
              <a href="#shop">Fabrics</a>
              <a href="#shop">Sale</a>
            </nav>
            <nav aria-label="Help">
              <h3>Help</h3>
              <Link href="/track">Track an order</Link>
              <Link href="/customer">My orders</Link>
              <a href="#shop">Shipping &amp; delivery</a>
              <a href="#shop">Returns</a>
              <a href="#shop">Contact</a>
            </nav>
            <nav aria-label="Creators">
              <h3>Creators</h3>
              <a href="#collections">Sell with us</a>
              <a href="#collections">Become a creator</a>
              <a href="#collections">About Adom Stores</a>
            </nav>
          </div>
          <div className="wrap footer-base">
            <span>© 2026 Adom Stores — SAMPLE demo shop, Accra. Not a real store.</span>
            <span>Pay with MoMo · Visa · Mastercard · Pay on delivery</span>
          </div>
        </footer>
      </main>
    </>
  );
}
