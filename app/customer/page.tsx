'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProductCard from '../../components/ProductCard';
import { PRODUCTS, formatGHS, getProduct } from '../../lib/data';
import { loadOrders, loadWishlist, type Order } from '../../lib/store';

export default function CustomerPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishes, setWishes] = useState<string[]>([]);

  useEffect(() => {
    setOrders(loadOrders());
    setWishes(loadWishlist());
    const onStore = () => {
      setOrders(loadOrders());
      setWishes(loadWishlist());
    };
    window.addEventListener('adom-store', onStore);
    return () => window.removeEventListener('adom-store', onStore);
  }, []);

  const wishedProducts = wishes.map((id) => getProduct(id)).filter(Boolean);

  return (
    <>
      <Header />
      <main id="main" className="wrap">
        <h1 className="page-title">My orders &amp; wishlist</h1>
        <p className="page-sub">Saved in this browser — this is a demo, so there is no account to sign into.</p>

        <section aria-label="My orders">
          <div className="section-head">
            <h2>My orders</h2>
            <Link href="/track">Track an order →</Link>
          </div>
          {orders.length === 0 ? (
            <div className="panel empty">
              <h2>No orders yet</h2>
              <p>Your orders will show up here after checkout.</p>
              <Link className="btn btn-primary" href="/">
                Shop New In
              </Link>
            </div>
          ) : (
            orders.map((o) => (
              <article className="order-card" key={o.id}>
                <div className="oc-head">
                  <b>{o.number}</b>
                  <span className={`status-pill ${o.status === 'Packed' ? 'packed' : o.status === 'Out for delivery' ? 'out' : o.status === 'Delivered' ? 'delivered' : o.status === 'Cancelled' ? 'cancelled' : ''}`}>
                    {o.status}
                  </span>
                </div>
                <ul>
                  {o.items.map((i) => (
                    <li key={i.productId + i.variant}>
                      {i.qty} × {i.name} ({i.variant}) — {formatGHS(i.price * i.qty)}
                    </li>
                  ))}
                </ul>
                <p>
                  Total <b>{formatGHS(o.total)}</b> · {o.deliveryLabel} · {o.paymentLabel}
                </p>
                <Link className="link-btn" href={`/track?order=${encodeURIComponent(o.number)}`}>
                  Track this order
                </Link>
              </article>
            ))
          )}
        </section>

        <section aria-label="My wishlist" style={{ marginTop: 24 }}>
          <div className="section-head">
            <h2>Wishlist</h2>
            <span>{wishedProducts.length} saved</span>
          </div>
          {wishedProducts.length === 0 ? (
            <div className="panel empty">
              <h2>Nothing saved yet</h2>
              <p>Tap the heart on any product to save it here.</p>
            </div>
          ) : (
            <div className="grid">
              {wishedProducts.map((p) => (
                <ProductCard key={p!.id} product={p!} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
