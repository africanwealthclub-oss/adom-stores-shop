'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '../../../components/Header';
import ProductCard from '../../../components/ProductCard';
import {
  PRODUCTS,
  REVIEWS,
  SHOP_WHATSAPP_DISPLAY,
  SIZE_GUIDE,
  STOCK_LABEL,
  formatGHS,
  getProduct,
} from '../../../lib/data';
import {
  addToCart,
  isWishlisted,
  joinWaitlist,
  loadWaitlist,
  productWaMessage,
  toggleWishlist,
  waLink,
} from '../../../lib/store';

export default function ProductPage() {
  const params = useParams();
  const product = getProduct(String(params.id));
  const [variant, setVariant] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [waitlisted, setWaitlisted] = useState(false);
  const [wished, setWished] = useState(false);
  const [gallery, setGallery] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const sizeGuideRef = useRef<HTMLDivElement>(null);
  const sizeGuideCloseRef = useRef<HTMLButtonElement>(null);
  const sizeGuideBtnRef = useRef<HTMLButtonElement>(null);

  // Size-guide modal: focus trap (same pattern as the bag drawer in
  // CartDrawer.tsx) — Tab/Shift+Tab stay inside, Esc closes, and focus
  // returns to the "Size guide" button that opened it.
  useEffect(() => {
    if (!sizeGuideOpen) return;
    const opener = sizeGuideBtnRef.current;
    sizeGuideCloseRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSizeGuideOpen(false);
        return;
      }
      if (e.key === 'Tab' && sizeGuideRef.current) {
        const focusables = sizeGuideRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      opener?.focus();
    };
  }, [sizeGuideOpen]);

  const selectedVariant = variant || (product?.variants?.[0] ?? 'Standard');
  const related = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.fabric === product.fabric),
    )
      .concat(PRODUCTS.filter((p) => p.id !== product.id))
      .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
      .slice(0, 4);
  }, [product]);
  const productReviews = useMemo(
    () => (product ? REVIEWS.filter((r) => r.productId === product.id) : []),
    [product],
  );

  if (!product) {
    return (
      <>
        <Header />
        <main className="wrap">
          <div className="empty">
            <h2>That product is not in this demo shop.</h2>
            <Link href="/" className="btn btn-primary">
              Back to the shop
            </Link>
          </div>
        </main>
      </>
    );
  }

  const out = product.stock === 'out';
  const onWaitlist = waitlisted || loadWaitlist().includes(product.id);
  const images = [product.photo, ...(product.photo2 ? [product.photo2] : [])];
  const salePct = product.compareAt ? Math.round((1 - product.price / product.compareAt) * 100) : 0;

  function handleAdd() {
    addToCart(product!.id, selectedVariant, qty);
    setAdded(true);
    window.dispatchEvent(new Event('adom-cart-open'));
    window.setTimeout(() => setAdded(false), 2500);
  }

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo product page. Prices in cedis.
      </div>
      <Header />
      <main className="wrap" id="main">
        <Link href="/" className="back-link">
          ← Back to the shop
        </Link>
        <div className="buybox">
          <div className="pdp-gallery">
            <div className="tile pdp-main" style={{ background: product.tile }}>
              <img src={images[gallery]} alt={product.name} />
              <span className="card-badges">
                {product.isNew && product.stock !== 'out' && <span className="badge badge-new">New</span>}
                {salePct > 0 && <span className="badge badge-sale">−{salePct}%</span>}
                {product.stock === 'out' && <span className="badge out">Out of stock</span>}
              </span>
            </div>
            {images.length > 1 && (
              <div className="pdp-thumbs" role="group" aria-label="Product images">
                {images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={'pdp-thumb' + (gallery === i ? ' active' : '')}
                    onClick={() => setGallery(i)}
                    aria-label={'View image ' + (i + 1) + ' of ' + product.name}
                    aria-pressed={gallery === i}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div>
            <span className="cat" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              {product.category} · {product.fabric}
            </span>
            <h1>{product.name}</h1>
            <p className="creator-lg">by {product.creator} — made in Ghana</p>
            <p className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
              {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}{' '}
              <span>{product.rating.toFixed(1)} ({product.reviews} reviews)</span>
            </p>
            <div className="price-big">
              {formatGHS(product.price)}{' '}
              {product.compareAt && <s className="compare-at">{formatGHS(product.compareAt)}</s>}{' '}
              <small>{product.unit}</small>
            </div>
            {salePct > 0 && (
              <p className="sale-note">You save {formatGHS(product.compareAt! - product.price)} ({salePct}% off).</p>
            )}
            <p className="desc">{product.description}</p>

            {product.variants && (
              <div className="variant-row">
                <label id="variant-label">{product.variantLabel ?? 'Options'}</label>
                <div className="variant-btns" role="group" aria-labelledby="variant-label">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      className={'variant-btn' + (selectedVariant === v ? ' active' : '')}
                      onClick={() => setVariant(v)}
                      aria-pressed={selectedVariant === v}
                    >
                      {v}
                    </button>
                  ))}
                </div>
                {product.variantLabel === 'Size' && (
                  <button type="button" className="link-btn" ref={sizeGuideBtnRef} onClick={() => setSizeGuideOpen(true)}>
                    Size guide
                  </button>
                )}
              </div>
            )}

            <div className="qty-row">
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Quantity</span>
              <span className="qty-stepper">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button>
              </span>
              <span className="muted" style={{ fontSize: '0.9rem' }}>
                Total: <b style={{ color: 'var(--ink)' }}>{formatGHS(product.price * qty)}</b>
              </span>
            </div>

            <div className="buy-actions">
              {out ? (
                <button
                  className="btn btn-primary btn-block"
                  disabled={onWaitlist}
                  onClick={() => {
                    joinWaitlist(product.id);
                    setWaitlisted(true);
                  }}
                >
                  {onWaitlist ? 'You are on the waitlist ✓' : 'Join the waitlist — we will message you'}
                </button>
              ) : (
                <>
                  <button className="btn btn-primary btn-block" onClick={handleAdd}>
                    {added ? 'Added to bag ✓' : 'Add to bag — ' + formatGHS(product.price * qty)}
                  </button>
                  <a
                    className="btn btn-wa btn-block"
                    href={waLink(productWaMessage(product.name, selectedVariant, product.price * qty))}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Order on WhatsApp
                  </a>
                </>
              )}
              <button
                type="button"
                className="btn btn-block"
                onClick={() => setWished(toggleWishlist(product.id))}
                aria-pressed={wished || isWishlisted(product.id)}
              >
                {wished || isWishlisted(product.id) ? '♥ Saved to wishlist' : '♡ Save to wishlist'}
              </button>
            </div>

            <div className="trust-strip">
              <span><b>Delivery:</b> same-day in Accra from GH₵25 · pickup free</span>
              <span><b>Payment:</b> MoMo or pay on delivery</span>
              <span><b>Returns:</b> 3 days, unused items</span>
              <span><b>Buyer protection</b> on every order</span>
            </div>
          </div>
        </div>

        <details className="accordion" open>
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
            <p>
              {product.fabric} — {product.specs.find(([k]) => k === 'Fabric' || k === 'Weave' || k === 'Material' || k === 'Beads')?.[1] ?? ''}.
              Care: {product.specs.find(([k]) => k === 'Care')?.[1] ?? 'Follow the label'}.
            </p>
            <p>Wash colours separately, dry in the shade, and iron on the reverse side to keep the print bright.</p>
          </div>
        </details>
        <details className="accordion">
          <summary>Shipping</summary>
          <div className="acc-body">
            Same-day delivery in Accra (order before 2pm) — GH₵25. Next-day delivery to
            Kumasi, Takoradi and Tema — GH₵45. Pick up from the shop in Osu is free and
            ready in 1 hour. We deliver worldwide — ask on WhatsApp for a quote.
          </div>
        </details>
        <details className="accordion">
          <summary>Returns</summary>
          <div className="acc-body">
            Unused items can be returned within 3 days with your order number, for a swap
            or a refund. Sale items can be swapped for another size. Questions? WhatsApp us
            on {SHOP_WHATSAPP_DISPLAY} (sample number).
          </div>
        </details>

        {productReviews.length > 0 && (
          <section className="section" aria-label="Customer reviews">
            <div className="section-head">
              <h2>Reviews</h2>
            </div>
            <div className="review-grid">
              {productReviews.map((r) => (
                <figure className="review-card" key={r.name}>
                  <blockquote>“{r.text}”</blockquote>
                  <figcaption>
                    <b>{r.name}</b> · {r.date}
                    <span className="rating">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section">
          <div className="section-head">
            <h2>You may also like</h2>
          </div>
          <div className="grid">
            {related.map((p, i) => (
              <div key={p.id} className="card-enter" style={{ animationDelay: `${Math.min(i, 4) * 55}ms` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
        <div className="sticky-spacer" />
      </main>

      {sizeGuideOpen && (
        <>
          <div className="drawer-backdrop" onClick={() => setSizeGuideOpen(false)} aria-hidden="true" />
          <div className="size-guide-modal" ref={sizeGuideRef} role="dialog" aria-modal="true" aria-label="Size guide">
            <div className="drawer-head">
              <h2>Size guide — women’s dresses &amp; tops</h2>
              <button className="icon-btn" ref={sizeGuideCloseRef} onClick={() => setSizeGuideOpen(false)} aria-label="Close size guide">✕</button>
            </div>
            <p className="muted">Measure over light clothing, tape flat. Between sizes? Take the larger one — Ankara cotton does not stretch.</p>
            <table className="spec-table">
              <thead>
                <tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hips</th></tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((r) => (
                  <tr key={r.size}><td><b>{r.size}</b></td><td>{r.bust}</td><td>{r.waist}</td><td>{r.hips}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="muted">Men’s shirts and smocks run true to size. Fabrics are sold by the yard — 6 yards makes a full dress or a two-piece.</p>
          </div>
        </>
      )}

      {!out && (
        <div className="sticky-buy">
          <div>
            <div className="sb-price">{formatGHS(product.price * qty)}</div>
            <div className="sb-name">{product.name}</div>
          </div>
          <button className="btn btn-primary" onClick={handleAdd}>
            {added ? 'Added ✓' : 'Add to bag'}
          </button>
        </div>
      )}
    </>
  );
}
