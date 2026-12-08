'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatGHS } from '../lib/data';
import { getMergedProduct, loadCart, loadSettings, updateCartQty, type CartItem } from '../lib/store';
import { IconDash, IconPlus, IconX } from './icons';

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [freeOver, setFreeOver] = useState(() => loadSettings().freeAccraOver);

  useEffect(() => {
    if (!open) return;
    setItems(loadCart());
    setFreeOver(loadSettings().freeAccraOver);
    const onStore = () => {
      setItems(loadCart());
      setFreeOver(loadSettings().freeAccraOver);
    };
    window.addEventListener('adom-store', onStore);
    return () => window.removeEventListener('adom-store', onStore);
  }, [open ]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((n, i) => {
    const p = getMergedProduct(i.productId);
    return n + (p ? p.price * i.qty : 0);
  }, 0);
  const toFree = Math.max(0, freeOver - subtotal);

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
        <div className="drawer-head">
          <h2>Your bag ({items.reduce((n, i) => n + i.qty, 0)})</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close bag">
            <IconX size={18} />
          </button>
        </div>
        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty">
              <h2>Your bag is empty</h2>
              <p>Browse the shop and add something you love.</p>
              <Link className="btn btn-primary" href="/" onClick={onClose}>
                Shop New In
              </Link>
            </div>
          ) : (
            <>
              {toFree > 0 && (
                <p className="note" style={{ margin: '12px 0 4px' }}>
                  Add <b>{formatGHS(toFree)}</b> more for free delivery in Accra.
                </p>
              )}
              {toFree === 0 && (
                <p className="note" style={{ margin: '12px 0 4px', color: 'var(--color-brand)', fontWeight: 700 }}>
                  You have free delivery in Accra.
                </p>
              )}
              {items.map((i) => {
                const p = getMergedProduct(i.productId);
                if (!p) return null;
                return (
                  <div className="cart-item" key={i.productId + i.variant}>
                    <Link className="thumb" href={`/product/${p.id}`} onClick={onClose}>
                      <img src={p.photo} alt={p.name} />
                    </Link>
                    <div className="ci-info">
                      <b>{p.name}</b>
                      <span>{i.variant}</span>
                      <span style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 }}>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: 30, height: 30 }}
                          onClick={() => updateCartQty(i.productId, i.variant, i.qty - 1)}
                          aria-label={`Remove one ${p.name}`}
                        >
                          <IconDash size={14} />
                        </button>
                        <span style={{ minWidth: 20, textAlign: 'center', fontWeight: 700 }}>{i.qty}</span>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: 30, height: 30 }}
                          onClick={() => updateCartQty(i.productId, i.variant, i.qty + 1)}
                          aria-label={`Add one ${p.name}`}
                        >
                          <IconPlus size={14} />
                        </button>
                      </span>
                    </div>
                    <span className="ci-price">{formatGHS(p.price * i.qty)}</span>
                  </div>
                );
              })}
            </>
          )}
        </div>
        {items.length > 0 && (
          <div className="drawer-foot">
            <div className="totals-row">
              <span>Subtotal</span>
              <b>{formatGHS(subtotal)}</b>
            </div>
            <div className="totals-row">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>
            <Link className="btn btn-primary btn-block" href="/cart" onClick={onClose}>
              Go to checkout
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
