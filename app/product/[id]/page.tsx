'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductCard from '../../../components/ProductCard';
import { IconDash, IconPlus, IconX } from '../../../components/icons';
import {
  PRODUCTS,
  REVIEWS,
  SIZE_GUIDE,
  formatGHS,
  type Product,
} from '../../../lib/data';
import { addToCart, isWishlisted, loadProducts, toggleWishlist, waLink, productWaMessage } from '../../../lib/store';

export default function ProductPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [catalogue, setCatalogue] = useState<Product[]>(PRODUCTS);
  const product = catalogue.find((p) => p.id === params.id);
  const [variant, setVariant] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [photo, setPhoto] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);
  const [wished, setWished] = useState(product ? isWishlisted(product.id) : false);
  const [added, setAdded] = useState(false);

  // Admin edits (add/edit/remove) live in localStorage — pick them up here.
  useEffect(() => {
    const refresh = () => setCatalogue(loadProducts());
    refresh();
    window.addEventListener('adom-store', refresh);
    return () => window.removeEventListener('adom-store', refresh);
  }, []);

  const related = useMemo(() => {
    if (!product) return [];
    return catalogue.filter((p) => p.id !== product.id && (p.category === product.category || p.designer === product.designer)).slice(0, 4);
  }, [product, catalogue]);

  const reviews = useMemo(() => {
    if (!product) return [];
    return REVIEWS.filter((r) => r.productId === product.id);
  }, [product]);

  if (!product) {
    return (
      <>
        <Header />
        <main id="main" className="wrap">
          <div className="empty">
            <h2>That piece is gone</h2>
            <p>It may have sold out or moved. Browse the shop for something similar.</p>
            <Link className="btn btn-primary" href="/">
              Back to the shop
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const chosen = variant ?? product.variants?.[0] ?? 'One size';
  const photos = [product.photo, product.photo2].filter(Boolean) as string[];
  const isSize = product.variantLabel === 'Size';

  const add = () => {
    addToCart(product.id, chosen, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const buyMomo = () => {
    addToCart(product.id, chosen, qty);
    router.push('/cart');
  };

  return (
    <>
      <Header />
      <main id="main" className="wrap">
        <Link className="back-link" href="/">
          ← Back to the shop
        </Link>
        <div className="buybox">
          <div className="pdp-gallery">
            <div className="pdp-main">
              <img src={photos[photo]} alt={product.name} />
              <span className="card-badges">
                {product.badge && <span className="badge new">{product.badge}</span>}
                {product.stock === 'low' && <span className="badge low">Only a few left</span>}
              </span>
            </div>
            {photos.length > 1 && (
              <div className="pdp-thumbs">
                {photos.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb${photo === i ? ' active' : ''}`}
                    onClick={() => setPhoto(i)}
                    aria-label={`View photo ${i + 1}`}
                    aria-pressed={photo === i}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="cat" style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--color-muted)' }}>
              {product.category}
            </span>
            <h1>{product.name}</h1>
            <p className="creator-lg">
              by {product.designer} · {product.fabric}
            </p>
            <p className="price-big">
              {formatGHS(product.price)} <small>{product.unit}</small>
              {product.compareAt && <small className="compare-at"> {formatGHS(product.compareAt)}</small>}
            </p>
            <p className="desc">{product.description}</p>
            <p className="note">
              {product.stock === 'low' ? 'Only a few left — order soon.' : 'In stock — ready to send.'}
            </p>

            {product.variants && (
              <div className="variant-row">
                <label id="variant-label">{product.variantLabel}</label>
                <div className="variant-btns" role="group" aria-labelledby="variant-label">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`variant-btn${chosen === v ? ' active' : ''}`}
                      onClick={() => setVariant(v)}
                      aria-pressed={chosen === v}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                {isSize && (
                  <button type="button" className="link-btn" style={{ marginTop: 8 }} onClick={() => setGuideOpen(true)}>
                    Size guide
                  </button>
                )}
              </div>
            )}

            <div className="qty-row">
              <div className="qty-stepper">
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">
                  <IconDash size={16} />
                </button>
                <span aria-label={`Quantity ${qty}`}>{qty}</span>
                <button type="button" onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
                  <IconPlus size={16} />
                </button>
              </div>
              <span className="muted">{formatGHS(product.price * qty)} total</span>
            </div>

            <div className="buy-actions">
              <button type="button" className="btn btn-primary btn-block" onClick={add}>
                {added ? 'Added to bag ✓' : `Add to bag — ${formatGHS(product.price * qty)}`}
              </button>
              <button type="button" className="btn btn-block" onClick={buyMomo}>
                Buy with MoMo
              </button>
              <a
                className="btn btn-block"
                href={waLink(productWaMessage(product.name, chosen, product.price))}
                target="_blank"
                rel="noreferrer"
              >
                Ask about this on WhatsApp
              </a>
            </div>

            <div className="pdp-trust">
              <span>
                <b>Delivery:</b> Accra 1–2 days (GH₵15) · Nationwide 3–5 days (GH₵35) · Free in Accra over GH₵300
              </span>
              <span>
                <b>Buyer protection</b> · Easy exchanges within 7 days
              </span>
            </div>

            <details className="accordion">
              <summary>Details</summary>
              <div className="acc-body">
                <table className="spec-table">
                  <tbody>
                    {product.specs.map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            <details className="accordion">
              <summary>Fabric &amp; care</summary>
              <div className="acc-body">
                <p>{product.specs.find(([k]) => k === 'Fabric' || k === 'Material' || k === 'Beads')?.[1] ?? product.fabric}</p>
                <p>{product.specs.find(([k]) => k === 'Care')?.[1] ?? 'Follow the care label.'}</p>
              </div>
            </details>
            <details className="accordion">
              <summary>Delivery &amp; returns</summary>
              <div className="acc-body">
                <p>Accra delivery in 1–2 days (GH₵15, free over GH₵300). Nationwide in 3–5 days (GH₵35). Pick up free from the shop in Osu.</p>
                <p>Wrong size? Exchange within 7 days — unworn, tags on.</p>
              </div>
            </details>
          </div>
        </div>

        {reviews.length > 0 && (
          <section className="section" aria-label="Reviews">
            <div className="section-head">
              <h2>What shoppers say</h2>
            </div>
            <div className="review-grid">
              {reviews.map((r) => (
                <figure className="review-card" key={r.name}>
                  <blockquote>“{r.text}”</blockquote>
                  <figcaption>
                    <b>{r.name}</b>
                    <span>{r.place}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="section" aria-label="You may also like">
            <div className="section-head">
              <h2>You may also like</h2>
            </div>
            <div className="grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        <div className="sticky-spacer" aria-hidden="true" />
        <div className="sticky-buy">
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="sb-name">{product.name}</div>
            <div className="sb-price">{formatGHS(product.price)}</div>
          </div>
          <button type="button" className="btn btn-primary" onClick={add}>
            {added ? 'Added ✓' : 'Add to bag'}
          </button>
        </div>
      </main>
      <Footer />

      {guideOpen && (
        <>
          <div className="modal-backdrop" onClick={() => setGuideOpen(false)} aria-hidden="true" />
          <div className="size-guide-modal" role="dialog" aria-modal="true" aria-label="Size guide">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2>Size guide</h2>
              <button type="button" className="icon-btn" onClick={() => setGuideOpen(false)} aria-label="Close size guide">
                <IconX size={18} />
              </button>
            </div>
            <p className="note">Measure over light clothing, tape level. Between sizes? Take the larger one.</p>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Bust</th>
                  <th>Waist</th>
                  <th>Hips</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((row) => (
                  <tr key={row.size}>
                    <td><b>{row.size}</b></td>
                    <td>{row.bust}</td>
                    <td>{row.waist}</td>
                    <td>{row.hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
