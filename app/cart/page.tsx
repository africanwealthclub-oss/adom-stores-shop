'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import {
  DELIVERY_OPTIONS,
  PAYMENT_OPTIONS,
  formatGHS,
  getProduct,
} from '../../lib/data';
import {
  CartItem,
  Order,
  loadCart,
  orderWaMessage,
  placeOrder,
  updateCartQty,
  waLink,
} from '../../lib/store';

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [delivery, setDelivery] = useState<string>('same-day');
  const [payment, setPayment] = useState<string>('momo');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [placed, setPlaced] = useState<Order | null>(null);
  const [error, setError] = useState('');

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

  const subtotal = lines.reduce((n, l) => n + (l.product?.price ?? 0) * l.qty, 0);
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
        name: l.product!.name,
        variant: l.variant,
        qty: l.qty,
        price: l.product!.price,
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
    setPlaced(order);
  }

  if (placed) {
    return (
      <>
        <div className="sample-bar">
          <b>SAMPLE SHOP</b> — demo order. No real order was placed.
        </div>
        <Header />
        <main className="wrap">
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
      <main className="wrap">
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
          <form onSubmit={handlePlace}>
            <div className="two-col">
              <div>
                <div className="panel">
                  <h2>Items ({lines.length})</h2>
                  {lines.map((l) => (
                    <div className="cart-item" key={l.productId + l.variant}>
                      <div className="thumb" style={{ background: l.product!.tile }}>
                        {l.product!.tileWord.slice(0, 3)}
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
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{l.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(l.productId, l.variant, l.qty + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </span>
                      <span className="ci-price">{formatGHS(l.product!.price * l.qty)}</span>
                    </div>
                  ))}
                </div>

                <div className="panel" style={{ marginTop: 16 }}>
                  <h2>Your details</h2>
                  <div className="field">
                    <label>Your name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ama Mensah"
                    />
                  </div>
                  <div className="field">
                    <label>WhatsApp number</label>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 024 000 0000"
                    />
                  </div>
                  {delivery !== 'pickup' && (
                    <div className="field">
                      <label>Delivery address</label>
                      <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="House number, street, area — e.g. 12 Palm Street, Osu"
                        rows={2}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="panel">
                  <h2>Delivery</h2>
                  {DELIVERY_OPTIONS.map((d) => (
                    <label
                      key={d.id}
                      className={'radio-card' + (delivery === d.id ? ' active' : '')}
                    >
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

                <div className="panel" style={{ marginTop: 16 }}>
                  <h2>Payment</h2>
                  {PAYMENT_OPTIONS.map((p) => (
                    <label
                      key={p.id}
                      className={'radio-card' + (payment === p.id ? ' active' : '')}
                    >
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

                <div className="panel" style={{ marginTop: 16 }}>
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
                    <p style={{ color: 'var(--red)', fontSize: '0.9rem', margin: '10px 0 0' }}>
                      {error}
                    </p>
                  )}
                  <button className="btn btn-primary btn-block" type="submit" style={{ marginTop: 12 }}>
                    Place order — {formatGHS(total)}
                  </button>
                  <p className="note" style={{ marginTop: 10 }}>
                    You will get an order number and a tracking link. No card details are
                    needed — pay with MoMo or when your order arrives.
                  </p>
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </>
  );
}
