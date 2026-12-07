'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cartCount } from '../lib/store';
import CartDrawer from './CartDrawer';

export default function Header({ onSearch }: { onSearch?: (q: string) => void }) {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [q, setQ] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const update = () => {
      setCount((prev) => {
        const next = cartCount();
        if (next > prev) {
          setBump(true);
          window.setTimeout(() => setBump(false), 450);
        }
        return next;
      });
    };
    update();
    window.addEventListener('adom-store', update);
    window.addEventListener('storage', update);
    const openDrawer = () => setDrawerOpen(true);
    window.addEventListener('adom-cart-open', openDrawer);
    return () => {
      window.removeEventListener('adom-store', update);
      window.removeEventListener('storage', update);
      window.removeEventListener('adom-cart-open', openDrawer);
    };
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="Adom Stores — home">
            <span className="logo-mark" aria-hidden="true">
              A
            </span>
            <span className="logo-word">
              Adom<span>.</span>
            </span>
          </Link>
          {pathname === '/' && (
            <div className="header-search">
              <span aria-hidden="true">⌕</span>
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  onSearch?.(e.target.value);
                }}
                placeholder="Search cement, roofing, dresses, fabric…"
                aria-label="Search products"
              />
            </div>
          )}
          <nav className="header-links" aria-label="Shop">
            <Link href="/customer">My orders</Link>
            <Link href="/track">Track order</Link>
          </nav>
          <button
            type="button"
            className="cart-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
          >
            Cart{' '}
            <span className={'cart-count' + (bump ? ' bump' : '')} aria-live="polite">
              {count}
            </span>
          </button>
        </div>
      </header>
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
