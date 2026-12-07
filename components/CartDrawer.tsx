'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { formatGHS, getProduct } from '../lib/data';
import {
  CartItem,
  Order,
  loadCart,
  orderWaMessage,
  updateCartQty,
  waLink,
} from '../lib/store';
import CheckoutForm from './CheckoutForm';
import { LogoMark } from './Logo';

type Step = 'cart' | 'checkout' | 'done';

/**
 * Cart drawer (slide-over). Opens from the header cart button and when an
 * item is added. Checkout happens inside the drawer; the /cart page keeps
 * the same flow for direct visits.
 */
export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [step, setStep] = useState<Step>('cart');
  const [placed, setPlaced] = useState<Order | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const load = () => setCart(loadCart());
    load();
    window.addEventListener('adom-store', load);
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Focus trap: keep Tab inside the drawer while it is open.
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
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
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('adom-store', load);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const lines = cart
    .map((i) => ({ ...i, product: getProduct(i.productId) }))
    .filter((l) => l.product);
  const subtotal = lines.reduce((n, l) => n + (l.product?.price ?? 0) * l.qty, 0);

  function handlePlaced(order: Order) {
    setPlaced(order);
    setStep('done');
  }

  function handleClose() {
    setStep('cart');
    setPlaced(null);
    onClose();
  }

  return (
    <>
      <div className="drawer-backdrop" onClick={handleClose} aria-hidden="true" />
      <aside className="drawer" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Shopping cart">
        <div className="drawer-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <LogoMark size={30} />
            <h2>
              {step === 'cart' && `Your cart (${lines.length})`}
              {step === 'checkout' && 'Checkout'}
              {step === 'done' && 'Order placed'}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            className="icon-btn"
            onClick={handleClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>
        <div className="drawer-steps" aria-hidden="true">
          <span className={step === 'cart' || step === 'checkout' || step === 'done' ? 'on' : ''} />
          <span className={step === 'checkout' || step === 'done' ? 'on' : ''} />
          <span className={step === 'done' ? 'on' : ''} />
        </div>

        {step === 'cart' && (
          <>
            <div className="drawer-body">
              {lines.length === 0 ? (
                <div className="empty">
                  <h2>Your cart is empty.</h2>
                  <p>Browse the shop, see the price, add what you need.</p>
                  <button className="btn btn-primary" onClick={handleClose}>
                    Start shopping
                  </button>
                </div>
              ) : (
                lines.map((l, i) => (
                  <div
                    className="cart-item drawer-item"
                    key={l.productId + l.variant}
                    style={{ animationDelay: `${Math.min(i, 6) * 55}ms` }}
                  >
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
                ))
              )}
            </div>
            {lines.length > 0 && (
              <div className="drawer-foot">
                <div className="totals-row">
                  <span>Subtotal</span>
                  <span>{formatGHS(subtotal)}</span>
                </div>
                <p className="note" style={{ margin: '2px 0 10px' }}>
                  Delivery from GH₵25 · pickup in Osu is free.
                </p>
                <button className="btn btn-primary btn-block" onClick={() => setStep('checkout')}>
                  Checkout — {formatGHS(subtotal)}
                </button>
                <Link href="/cart" className="btn btn-block" style={{ marginTop: 8 }} onClick={handleClose}>
                  Open full cart page
                </Link>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <div className="drawer-body">
            <button className="link-btn" onClick={() => setStep('cart')} style={{ margin: '10px 0 4px' }}>
              ← Back to cart
            </button>
            <CheckoutForm lines={lines} onPlaced={handlePlaced} compact />
          </div>
        )}

        {step === 'done' && placed && (
          <div className="drawer-body">
            <div className="confirm-box">
              <div className="tick">✓</div>
              <h1>Order placed — thank you, {placed.name}!</h1>
              <p className="muted">Your order number is</p>
              <p className="order-no">{placed.number}</p>
              <p className="muted">
                Total <b style={{ color: 'var(--ink)' }}>{formatGHS(placed.total)}</b> ·{' '}
                {placed.deliveryLabel} · {placed.paymentLabel}
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href={'/track?order=' + placed.number} className="btn btn-primary" onClick={handleClose}>
                  Track your order
                </Link>
                <a className="btn btn-wa" href={waLink(orderWaMessage(placed))} target="_blank" rel="noreferrer">
                  Send order on WhatsApp
                </a>
              </div>
              <p style={{ marginTop: 14 }}>
                <button className="link-btn" onClick={handleClose}>
                  Continue shopping
                </button>
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
