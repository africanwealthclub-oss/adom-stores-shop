'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import CheckoutForm from '../../components/CheckoutForm';
import { IconCheck } from '../../components/icons';
import { formatGHS } from '../../lib/data';
import { loadCart, orderWaMessage, waLink, type CartItem, type Order } from '../../lib/store';

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [placed, setPlaced] = useState<Order | null>(null);

  useEffect(() => {
    setItems(loadCart());
    const onStore = () => setItems(loadCart());
    window.addEventListener('adom-store', onStore);
    return () => window.removeEventListener('adom-store', onStore);
  }, []);

  return (
    <>
      <Header />
      <main id="main" className="wrap">
        <h1 className="page-title">Checkout</h1>
        <p className="page-sub">Demo checkout — no real payment is taken.</p>

        {placed ? (
          <div className="panel confirm-box">
            <span className="tick">
              <IconCheck size={30} />
            </span>
            <h1>Thank you, {placed.name.split(' ')[0]}!</h1>
            <p>Your order is received. We will confirm it on WhatsApp shortly.</p>
            <p className="order-no">{placed.number}</p>
            <p>
              Total <b>{formatGHS(placed.total)}</b> · {placed.deliveryLabel} · {placed.paymentLabel}
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 16 }}>
              <a className="btn btn-primary" href={waLink(orderWaMessage(placed))} target="_blank" rel="noreferrer">
                Confirm on WhatsApp
              </a>
              <Link className="btn" href={`/track?order=${encodeURIComponent(placed.number)}`}>
                Track your order
              </Link>
              <Link className="btn" href="/">
                Keep shopping
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="panel empty">
            <h2>Your bag is empty</h2>
            <p>Browse the shop and add something you love.</p>
            <Link className="btn btn-primary" href="/">
              Shop New In
            </Link>
          </div>
        ) : (
          <CheckoutForm items={items} onPlaced={setPlaced} />
        )}
      </main>
      <Footer />
    </>
  );
}
