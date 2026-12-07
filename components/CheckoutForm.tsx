'use client';

import { useState } from 'react';
import {
  DELIVERY_OPTIONS,
  PAYMENT_OPTIONS,
  formatGHS,
  getProduct,
} from '../lib/data';
import { Order, placeOrder } from '../lib/store';

export interface CheckoutLine {
  productId: string;
  variant: string;
  qty: number;
}

/** Shared checkout form — used by the /cart page and the cart-drawer checkout step. */
export default function CheckoutForm({
  lines,
  onPlaced,
  compact = false,
}: {
  lines: CheckoutLine[];
  onPlaced: (order: Order) => void;
  compact?: boolean;
}) {
  const [delivery, setDelivery] = useState<string>('same-day');
  const [payment, setPayment] = useState<string>('momo');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  const subtotal = lines.reduce((n, l) => n + (getProduct(l.productId)?.price ?? 0) * l.qty, 0);
  const deliveryOpt = DELIVERY_OPTIONS.find((d) => d.id === delivery) ?? DELIVERY_OPTIONS[0];
  const paymentOpt = PAYMENT_OPTIONS.find((p) => p.id === payment) ?? PAYMENT_OPTIONS[0];
  const total = subtotal + deliveryOpt.fee;

  function handlePlace(e: React.FormEvent) {
    e.preventDefault();
    if (lines.length === 0) return;
    if (!name.trim() || !phone.trim()) {
      setError('Please add your name and WhatsApp number so we can confirm your order.');
      return;
    }
    if (delivery !== 'pickup' && !address.trim()) {
      setError('Please add a delivery address (or choose pickup from the shop).');
      return;
    }
    setError('');
    const order = placeOrder({
      items: lines.map((l) => ({
        productId: l.productId,
        name: getProduct(l.productId)!.name,
        variant: l.variant,
        qty: l.qty,
        price: getProduct(l.productId)!.price,
      })),
      subtotal,
      deliveryFee: deliveryOpt.fee,
      total,
      deliveryOption: deliveryOpt.id,
      deliveryLabel: deliveryOpt.label,
      payment: paymentOpt.id,
      paymentLabel: paymentOpt.label,
      name: name.trim(),
      phone: phone.trim(),
      address: delivery === 'pickup' ? 'Pickup — Osu shop' : address.trim(),
      status: 'Received',
    });
    onPlaced(order);
  }

  return (
    <form onSubmit={handlePlace}>
      <div className="panel" style={compact ? { boxShadow: 'none' } : undefined}>
        <h2>Your details</h2>
        <div className="field">
          <label htmlFor="co-name">Your name</label>
          <input
            id="co-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ama Mensah"
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label htmlFor="co-phone">WhatsApp number</label>
          <input
            id="co-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 024 000 0000"
            autoComplete="tel"
            inputMode="tel"
          />
        </div>
        {delivery !== 'pickup' && (
          <div className="field">
            <label htmlFor="co-address">Delivery address</label>
            <textarea
              id="co-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House number, street, area — e.g. 12 Palm Street, Osu"
              rows={2}
              autoComplete="street-address"
            />
          </div>
        )}
      </div>

      <div className="panel" style={{ marginTop: 16, boxShadow: compact ? 'none' : undefined }}>
        <h2>Delivery</h2>
        {DELIVERY_OPTIONS.map((d) => (
          <label key={d.id} className={'radio-card' + (delivery === d.id ? ' active' : '')}>
            <input
              type="radio"
              name="delivery"
              checked={delivery === d.id}
              onChange={() => setDelivery(d.id)}
            />
            <span>
              <b>{d.label}</b>
              <span>{d.detail}</span>
            </span>
            <span className="fee">{d.fee === 0 ? 'Free' : formatGHS(d.fee)}</span>
          </label>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 16, boxShadow: compact ? 'none' : undefined }}>
        <h2>Payment</h2>
        {PAYMENT_OPTIONS.map((p) => (
          <label key={p.id} className={'radio-card' + (payment === p.id ? ' active' : '')}>
            <input
              type="radio"
              name="payment"
              checked={payment === p.id}
              onChange={() => setPayment(p.id)}
            />
            <span>
              <b>{p.label}</b>
              <span>{p.detail}</span>
            </span>
          </label>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 16, boxShadow: compact ? 'none' : undefined }}>
        <h2>Order summary</h2>
        <div className="totals-row">
          <span>Items</span>
          <span>{formatGHS(subtotal)}</span>
        </div>
        <div className="totals-row">
          <span>Delivery — {deliveryOpt.label}</span>
          <span>{deliveryOpt.fee === 0 ? 'Free' : formatGHS(deliveryOpt.fee)}</span>
        </div>
        <div className="totals-row grand">
          <span>Total</span>
          <span>{formatGHS(total)}</span>
        </div>
        {error && (
          <p role="alert" style={{ color: 'var(--color-danger)', fontSize: '0.9rem', margin: '10px 0 0' }}>
            {error}
          </p>
        )}
        <button className="btn btn-primary btn-block" type="submit" style={{ marginTop: 12 }}>
          Place order — {formatGHS(total)}
        </button>
        <p className="note" style={{ marginTop: 10 }}>
          You will get an order number and a tracking link. No card details are needed —
          pay with MoMo or when your order arrives.
        </p>
      </div>
    </form>
  );
}
