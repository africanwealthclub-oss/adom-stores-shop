'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import CheckoutForm from '../../components/CheckoutForm';
import { formatGHS, getProduct } from '../../lib/data';
import { CartItem, Order, loadCart, orderWaMessage, updateCartQty, waLink } from '../../lib/store';

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [placed, setPlaced] = useState<Order | null>(null);

  useEffect(() => {
    const load = () => setCart(loadCart());
    load();
    window.addEventListener('adom-store', load);
    return () => window.removeEventListener('adom-store', load);
  }, []);

  const lines = useMemo(
    () =>
      cart
        .map((i) => ({ ...i, product: getProduct(i.productId) }))
        .filter((l) => l.product),
    [cart],
  );

  if (placed) {
    return (
      <>
        <div className="sample-bar">
          <b>SAMPLE SHOP</b> — demo order. No real order was placed.
        </div>
        <Header />
        <main className="wrap" id="main">
          <div className="panel confirm-box" style={{ marginTop: 24 }}>
            <div className="tick">✓</div>
            <h1>Order placed — thank you, {placed.name}!</h1>
            <p className="muted">Your order number is</p>
            <p className="order-no">{placed.number}</p>
            <p className="muted">
              Total <b style={{ color: 'var(--ink)' }}>{formatGHS(placed.total)}</b> ·{' '}
              {placed.deliveryLabel} · {placed.paymentLabel}
            </p>
            <p className="muted">
              We have received your order. You can track it yourself — no need to call us.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href={'/track?order=' + placed.number} className="btn btn-primary">
                Track your order
              </Link>
              <a className="btn btn-wa" href={waLink(orderWaMessage(placed))} target="_blank" rel="noreferrer">
                Send order on WhatsApp
              </a>
              <Link href="/" className="btn">
                Continue shopping
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo cart &amp; checkout. No real orders are taken here.
      </div>
      <Header />
      <main className="wrap" id="main">
        <h1 className="page-title">Your cart &amp; checkout</h1>
        <p className="page-sub">
          No account needed — just your name and WhatsApp number. Pay with MoMo or on
          delivery.
        </p>
        {lines.length === 0 ? (
          <div className="panel empty">
            <h2>Your cart is empty.</h2>
            <p>Browse the shop, see the price, add what you need.</p>
            <Link href="/" className="btn btn-primary">
              Back to the shop
            </Link>
          </div>
        ) : (
          <div className="two-col">
            <div>
              <div className="panel">
                <h2>Items ({lines.length})</h2>
                {lines.map((l) => (
                  <div className="cart-item" key={l.productId + l.variant}>
                    <div className="thumb">
                      <img src={l.product!.photo} alt="" loading="lazy" />
                    </div>
                    <div className="ci-info">
                      <b>{l.product!.name}</b>
                      <span>
                        {l.variant} · {formatGHS(l.product!.price)} {l.product!.unit}
                      </span>
                    </div>
                    <span className="qty-stepper">
                      <button
                        type="button"
                        onClick={() => updateCartQty(l.productId, l.variant, l.qty - 1)}
                        aria-label={'Decrease quantity of ' + l.product!.name}
                      >
                        −
                      </button>
                      <span>{l.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(l.productId, l.variant, l.qty + 1)}
                        aria-label={'Increase quantity of ' + l.product!.name}
                      >
                        +
                      </button>
                    </span>
                    <span className="ci-price">{formatGHS(l.product!.price * l.qty)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <CheckoutForm lines={lines} onPlaced={setPlaced} />
            </div>
          </div>
        )}
      </main>
    </>
  );
}
