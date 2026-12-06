'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '../../../components/Header';
import ProductCard from '../../../components/ProductCard';
import { getProduct, PRODUCTS, STOCK_LABEL, formatGHS, SHOP_WHATSAPP_DISPLAY } from '../../../lib/data';
import {
  addToCart,
  addQuote,
  joinWaitlist,
  loadWaitlist,
  productWaMessage,
  waLink,
} from '../../../lib/store';

export default function ProductPage() {
  const params = useParams();
  const product = getProduct(String(params.id));
  const [variant, setVariant] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [waitlisted, setWaitlisted] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteName, setQuoteName] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteQty, setQuoteQty] = useState('');
  const [quoteDone, setQuoteDone] = useState(false);

  const selectedVariant = variant || (product?.variants?.[0] ?? 'Standard');
  const related = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.dept === product.dept && p.id !== product.id).slice(0, 4);
  }, [product]);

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

  function handleAdd() {
    addToCart(product!.id, selectedVariant, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2500);
  }

  function handleQuote(e: React.FormEvent) {
    e.preventDefault();
    addQuote({
      productId: product!.id,
      productName: product!.name,
      qty: quoteQty || 'Not stated',
      name: quoteName,
      phone: quotePhone,
      note: 'Bulk quote request from product page',
    });
    setQuoteDone(true);
  }

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo product page. Prices in cedis.
      </div>
      <Header />
      <main className="wrap">
        <Link href="/" className="back-link">
          ← Back to the shop
        </Link>
        <div className="buybox">
          <div className="tile" style={{ background: product.tile }}>
            <span className="tile-word">{product.tileWord}</span>
            <span
              className={
                'badge ' +
                (product.stock === 'low' ? 'low' : product.stock === 'out' ? 'out' : '')
              }
              style={{ position: 'absolute', top: 12, left: 12 }}
            >
              {product.isNew && product.stock !== 'out' ? 'New · ' : ''}
              {STOCK_LABEL[product.stock]}
            </span>
          </div>
          <div>
            <span className="cat" style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              {product.dept === 'materials' ? 'Building Materials' : 'Fashion'} · {product.category}
            </span>
            <h1>{product.name}</h1>
            <div className="price-big">
              {formatGHS(product.price)} <small>{product.unit}</small>
            </div>
            <p className="desc">{product.description}</p>

            {product.variants && (
              <div className="variant-row">
                <label>{product.variantLabel ?? 'Options'}</label>
                <div className="variant-btns">
                  {product.variants.map((v) => (
                    <button
                      key={v}
                      className={'variant-btn' + (selectedVariant === v ? ' active' : '')}
                      onClick={() => setVariant(v)}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="qty-row">
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Quantity</span>
              <span className="qty-stepper">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
                <span>{qty}</span>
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
                    {added ? 'Added to cart ✓' : 'Add to cart — ' + formatGHS(product.price * qty)}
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
            </div>

            <div className="trust-strip">
              <span>
                <b>Delivery:</b> same-day in Accra from GH₵25 · pickup free
              </span>
              <span>
                <b>Payment:</b> MoMo or pay on delivery
              </span>
              <span>
                <b>Returns:</b> 3 days, unused items
              </span>
            </div>

            {product.bulkQuote && !out && (
              <div className="bulk-box">
                <p>
                  <b>Buying in bulk for a project?</b> Prices vary by quantity and transport
                  — request a bulk quote and we confirm the best price before you commit.
                </p>
                {quoteDone ? (
                  <p>
                    <b>Quote requested ✓</b> We will message you with the bulk price. Your
                    request is saved under “Quote requests” in the demo admin.
                  </p>
                ) : quoteOpen ? (
                  <form onSubmit={handleQuote}>
                    <div className="field">
                      <label>Quantity needed</label>
                      <input
                        value={quoteQty}
                        onChange={(e) => setQuoteQty(e.target.value)}
                        placeholder="e.g. 200 bags"
                        required
                      />
                    </div>
                    <div className="field">
                      <label>Your name</label>
                      <input
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                        placeholder="e.g. Ama Mensah"
                        required
                      />
                    </div>
                    <div className="field">
                      <label>WhatsApp number</label>
                      <input
                        value={quotePhone}
                        onChange={(e) => setQuotePhone(e.target.value)}
                        placeholder="e.g. 024 000 0000"
                        required
                      />
                    </div>
                    <button className="btn btn-primary btn-block" type="submit">
                      Request bulk quote
                    </button>
                  </form>
                ) : (
                  <button className="btn" onClick={() => setQuoteOpen(true)}>
                    Need bulk? Request a quote
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <details className="accordion" open>
          <summary>Specifications</summary>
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
          <summary>Delivery &amp; returns</summary>
          <div className="acc-body">
            Same-day delivery in Accra (order before 2pm) — GH₵25. Next-day delivery to
            Kumasi, Takoradi and Tema — GH₵45. Pick up from the shop in Osu is free and
            ready in 1 hour. Unused items can be returned within 3 days with your order
            number. Questions? WhatsApp us on {SHOP_WHATSAPP_DISPLAY} (sample number).
          </div>
        </details>

        <section className="section">
          <div className="section-head">
            <h2>You may also need</h2>
          </div>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
        <div className="sticky-spacer" />
      </main>

      {!out && (
        <div className="sticky-buy">
          <div>
            <div className="sb-price">{formatGHS(product.price * qty)}</div>
            <div className="sb-name">{product.name}</div>
          </div>
          <button className="btn btn-primary" onClick={handleAdd}>
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>
      )}
    </>
  );
}
