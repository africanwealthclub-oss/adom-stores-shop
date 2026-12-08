'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { CATEGORIES } from '../lib/data';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const join = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
  };

  return (
    <>
      <section className="newsletter">
        <div className="wrap">
          <h2>Join the list for new drops</h2>
          <p>New collections, restocks and designer stories. No spam.</p>
          {done ? (
            <p className="news-done">You are on the list — welcome to Adom Stores.</p>
          ) : (
            <form className="news-form" onSubmit={join}>
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-light">
                Join
              </button>
            </form>
          )}
        </div>
      </section>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <Logo dark />
              <p className="muted" style={{ marginTop: 12 }}>
                African fashion, made in Accra. Ankara, Kente, smocks, fabrics and accessories —
                see the price, check the stock, order in minutes.
              </p>
              <p className="muted">Osu, Accra · +233 24 000 0000</p>
            </div>
            <div>
              <h3>Shop</h3>
              <nav aria-label="Shop">
                <Link href="/?cat=New">New In</Link>
                {CATEGORIES.slice(0, 5).map((c) => (
                  <Link key={c} href={`/?cat=${encodeURIComponent(c)}`}>
                    {c}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <h3>Help</h3>
              <nav aria-label="Help">
                <Link href="/track">Track your order</Link>
                <Link href="/customer">My orders</Link>
                <Link href="/cart">Delivery &amp; checkout</Link>
                <Link href="/">Size guide</Link>
              </nav>
            </div>
            <div>
              <h3>About</h3>
              <nav aria-label="About">
                <Link href="/#story">Our story</Link>
                <Link href="/#designers">Designers</Link>
                <Link href="/admin">Shop admin (demo)</Link>
              </nav>
            </div>
          </div>
          <div className="footer-base">
            <span>
              <b>SAMPLE STORE</b> — demo built to show what a real boutique site can look like. Prices in GH₵.
              No real orders, no real payments.
            </span>
            <span>Adom Stores · Osu, Accra · Demo</span>
          </div>
        </div>
      </footer>
    </>
  );
}
