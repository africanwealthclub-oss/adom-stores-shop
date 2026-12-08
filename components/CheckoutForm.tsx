'use client';

import { useMemo, useState } from 'react';
import {
  DELIVERY_OPTIONS,
  FREE_ACCRA_OVER,
  PAYMENT_OPTIONS,
  formatGHS,
  getProduct,
} from '../lib/data';
import { placeOrder, updateCartQty, type CartItem, type Order } from '../lib/store';
import { IconCheck } from './icons';

const STEPS = ['Cart', 'Delivery', 'Payment', 'Confirm'];

export default function CheckoutForm({
  items,
  onPlaced,
}: {
  items: CartItem[];
  onPlaced: (order: Order) => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryId, setDeliveryId] = useState<string>('accra');
  const [paymentId, setPaymentId] = useState<string>('momo');
  const [error, setError] = useState('');
  const [step, setStep] = useState(2); // 1 Cart done, 2 Delivery active

  const lines = useMemo(
    () =>
      items
        .map((i) => ({ item: i, product: getProduct(i.productId) }))
        .filter((x): x is { item: CartItem; product: NonNullable<ReturnType<typeof getProduct>> } => !!x.product),
    [items],
  );
  const subtotal = lines.reduce((n, l) => n + l.product.price * l.item.qty, 0);
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === deliveryId)!;
  const deliveryFee =
    deliveryId === 'accra' && subtotal >= FREE_ACCRA_OVER ? 0 : delivery.id === 'pickup' ? 0 : delivery.fee;
  const total = subtotal + deliveryFee;
  const payment = PAYMENT_OPTIONS.find((p) => p.id === paymentId)!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill in your name, phone number and delivery address.');
      return;
    }
    setError('');
    const order = placeOrder({
      items: lines.map((l) => ({
        productId: l.product.id,
        name: l.product.name,
        variant: l.item.variant,
        qty: l.item.qty,
        price: l.product.price,
      })),
      subtotal,
      deliveryFee,
      total,
      deliveryOption: delivery.id,
      deliveryLabel: delivery.label,
      payment: payment.id,
      paymentLabel: payment.label,
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      status: 'Received',
    });
    setStep(4);
    onPlaced(order);
  };

  return (
    <form onSubmit={submit} noValidate>
      <div className="stepper" aria-label="Checkout steps">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const cls = n < step ? 'done' : n === step ? 'active' : '';
          return (
            <div key={label} className={`step ${cls}`}>
              <span className="dot">{n < step ? <IconCheck size={16} /> : n}</span>
              <span>{label}</span>
            </div>
          );
        })}
      </div>

      <div className="two-col">
        <div>
          <section className="panel" style={{ marginBottom: 16 }}>
            <h2>Delivery details</h2>
            <div className="field">
              <label htmlFor="co-name">Full name</label>
              <input id="co-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Akosua Mensah" autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="co-phone">Phone (MoMo number)</label>
              <input
                id="co-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+233 24 000 0000"
                autoComplete="tel"
                inputMode="tel"
              />
            </div>
            <div className="field">
              <label htmlFor="co-address">Delivery address</label>
              <input
                id="co-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="14 Oxford Street, Osu, Accra"
                autoComplete="street-address"
              />
            </div>
            {error && <p className="field-error" role="alert" style={{ color: 'var(--color-danger)' }}>{error}</p>}
          </section>

          <section className="panel" style={{ marginBottom: 16 }}>
            <h2>Delivery option</h2>
            {DELIVERY_OPTIONS.map((d) => {
              const fee = d.id === 'accra' && subtotal >= FREE_ACCRA_OVER ? 0 : d.fee;
              return (
                <label key={d.id} className={`radio-card${deliveryId === d.id ? ' active' : ''}`}>
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryId === d.id}
                    onChange={() => setDeliveryId(d.id)}
                  />
                  <span>
                    <b>{d.label}</b>
                    <span>{d.detail}</span>
                    {d.id === 'accra' && subtotal >= FREE_ACCRA_OVER && (
                      <span style={{ display: 'block', color: 'var(--color-brand)', fontWeight: 700 }}>
                        Free — your order is over {formatGHS(FREE_ACCRA_OVER)}
                      </span>
                    )}
                  </span>
                  <span className="fee">{fee === 0 ? 'Free' : formatGHS(fee)}</span>
                </label>
              );
            })}
          </section>

          <section className="panel">
            <h2>Payment</h2>
            <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {PAYMENT_OPTIONS.map((p) => (
                <label key={p.id} className={`radio-card${paymentId === p.id ? ' active' : ''}`} style={{ marginBottom: 0, justifyContent: 'center' }}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentId === p.id}
                    onChange={() => {
                      setPaymentId(p.id);
                      setStep(3);
                    }}
                  />
                  <span>
                    <b>{p.label}</b>
                    <span>{p.detail}</span>
                  </span>
                </label>
              ))}
            </div>
            <p className="note" style={{ marginTop: 12 }}>
              Demo checkout — no real payment is taken. Your order is saved in this browser so you can
              track it and see it in the shop admin.
            </p>
          </section>
        </div>

        <aside className="panel panel-tint" aria-label="Order summary">
          <h2>Order summary</h2>
          {lines.map((l) => (
            <div className="cart-item" key={l.item.productId + l.item.variant}>
              <span className="thumb">
                <img src={l.product.photo} alt={l.product.name} />
              </span>
              <div className="ci-info">
                <b>{l.product.name}</b>
                <span>
                  {l.item.variant} × {l.item.qty}
                </span>
              </div>
              <span className="ci-price">{formatGHS(l.product.price * l.item.qty)}</span>
            </div>
          ))}
          <div className="totals-row">
            <span>Subtotal</span>
            <b>{formatGHS(subtotal)}</b>
          </div>
          <div className="totals-row">
            <span>Delivery ({delivery.label})</span>
            <b>{deliveryFee === 0 ? 'Free' : formatGHS(deliveryFee)}</b>
          </div>
          <div className="totals-row grand">
            <span>Total</span>
            <span>{formatGHS(total)}</span>
          </div>
          <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
            Place order — {formatGHS(total)}
          </button>
          <p className="note" style={{ marginTop: 10 }}>
            Buyer protection on every order · Easy exchanges within 7 days
          </p>
        </aside>
      </div>
    </form>
  );
}
