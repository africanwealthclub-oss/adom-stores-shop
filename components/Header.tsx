'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cartCount, loadWishlist } from '../lib/store';
import CartDrawer from './CartDrawer';
import { Logo } from './Logo';

const NAV = [
  { label: 'New In', href: '/?filter=new' },
  { label: 'Women', href: '/?filter=women' },
  { label: 'Men', href: '/?filter=men' },
  { label: 'Collections', href: '/#collections' },
  { label: 'Fabrics', href: '/?filter=fabrics' },
  { label: 'Sale', href: '/?filter=sale' },
];

export default function Header({ onSearch }: { onSearch?: (q: string) => void }) {
  const [count, setCount] = useState(0);
  const [wishCount, setWishCount] = useState(0);
  const [bump, setBump] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [q, setQ] = useState('');
  const pathname = usePathname();
  const router = useRouter();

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
      setWishCount(loadWishlist().length);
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

  function goFilter(filter: string) {
    if (pathname === '/') {
      window.dispatchEvent(new CustomEvent('adom-filter', { detail: filter }));
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/?filter=' + filter);
    }
  }

  return (
    <>
      <div className="announce-bar" role="note">
        Free delivery in Accra on orders over GH₵500 · New: The Ankara Edit · Pay on delivery
      </div>
      <header className="site-header">
        <div className="wrap header-inner">
          <Link href="/" aria-label="Adom Stores — home">
            <Logo />
          </Link>
          <nav className="header-nav" aria-label="Shop">
            {NAV.map((n) => (
              <button key={n.label} type="button" className="nav-link" onClick={() => goFilter(n.href.split('filter=')[1] ?? '')}>
                {n.label}
              </button>
            ))}
          </nav>
          {pathname === '/' && (
            <div className="header-search">
              <span aria-hidden="true">⌕</span>
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  onSearch?.(e.target.value);
                }}
                placeholder="Search dresses, Kente, smocks…"
                aria-label="Search products"
              />
            </div>
          )}
          <div className="header-icons">
            <Link href="/customer" className="header-icon" aria-label="My orders and account">
              Account
            </Link>
            <button
              type="button"
              className="header-icon"
              onClick={() => goFilter('wishlist')}
              aria-label={`Wishlist, ${wishCount} item${wishCount === 1 ? '' : 's'}`}
            >
              ♥ {wishCount > 0 ? <span className="wish-count">{wishCount}</span> : null}
            </button>
            <button
              type="button"
              className="cart-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}
            >
              Bag{' '}
              <span className={'cart-count' + (bump ? ' bump' : '')} aria-live="polite">
                {count}
              </span>
            </button>
          </div>
        </div>
      </header>
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
