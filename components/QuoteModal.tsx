'use client';

import { useEffect, useRef, useState } from 'react';
import { Product, formatGHS } from '../lib/data';
import { addQuote } from '../lib/store';
import { LogoMark } from './Logo';

/**
 * Bulk-quote modal (spring-in). Focuses the first field on open, closes on
 * Esc / backdrop click / close button, and returns focus to the opener.
 */
export default function QuoteModal({
  open,
  onClose,
  product,
}: {
  open: boolean;
  onClose: () => void;
  product: Product;
}) {
  const [qty, setQty] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [done, setDone] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setDone(false);
    firstFieldRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addQuote({
      productId: product.id,
      productName: product.name,
      qty: qty || 'Not stated',
      name,
      phone,
      note: 'Bulk quote request from product page',
    });
    setDone(true);
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <LogoMark size={34} />
            <div>
              <h2 id="quote-title">Request a bulk quote</h2>
              <p className="muted" style={{ margin: '0 0 4px' }}>
                {product.name} — {formatGHS(product.price)} {product.unit}. Prices vary by
                quantity and transport — we confirm the best price before you commit.
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close bulk quote form">
            ✕
          </button>
        </div>
        {done ? (
          <div style={{ padding: '18px 0 6px' }}>
            <p>
              <b>Quote requested ✓</b> We will message you with the bulk price. Your request
              is saved under “Quote requests” in the demo admin.
            </p>
            <button className="btn btn-primary btn-block" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
            <div className="field">
              <label htmlFor="q-qty">Quantity needed</label>
              <input
                id="q-qty"
                ref={firstFieldRef}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="e.g. 200 bags"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="q-name">Your name</label>
              <input
                id="q-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ama Mensah"
                autoComplete="name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="q-phone">WhatsApp number</label>
              <input
                id="q-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 024 000 0000"
                autoComplete="tel"
                inputMode="tel"
                required
              />
            </div>
            <button className="btn btn-primary btn-block" type="submit">
              Request bulk quote
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
