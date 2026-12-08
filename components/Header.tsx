'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from './Logo';
import { IconBag, IconHeart, IconSearch } from './icons';
import { cartCount, loadWishlist } from '../lib/store';
import { CATEGORIES } from '../lib/data';
import CartDrawer from './CartDrawer';

export default function Header() {
  const router = useRouter();
  const [count, setCount] = useState(0);
  const [wishes, setWishes] = useState(0);
  const [bump, setBump] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [q, setQ] = useState('');

  const refresh = () => {
    setCount(cartCount());
    setWishes(loadWishlist().length);
  };

  useEffect(() => {
    refresh();
    const onStore = () => {
      refresh();
      setBump(true);
      window.setTimeout(() => setBump(false), 400);
    };
    window.addEventListener('adom-store', onStore);
    return () => window.removeEventListener('adom-store', onStore);
  }, []);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(q.trim() ? `/?q=${encodeURIComponent(q.trim())}` : '/');
  };

  return (
    <>
      <div className="announce-bar">Free delivery in Accra on orders over GH₵300 · MoMo &amp; card accepted</div>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" aria-label="Adom Stores — home">
            <Logo />
          </Link>
          <span className="sample-pill">SAMPLE</span>
          <nav className="header-nav" aria-label="Categories">
            {CATEGORIES.slice(0, 6).map((c) => (
              <Link key={c} className="nav-link" href={`/?cat=${encodeURIComponent(c)}`}>
                {c}
              </Link>
            ))}
          </nav>
          <form className="header-search" onSubmit={search} role="search">
            <IconSearch size={16} />
            <input
              type="search"
              placeholder="Search dresses, Kente, smocks…"
              aria-label="Search products"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </form>
          <div className="header-icons">
            <Link className="header-icon" href="/customer" aria-label={`Wishlist, ${wishes} saved`}>
              <IconHeart size={18} />
              {wishes > 0 && <span className="wish-count">{wishes}</span>}
              <span className="sr-only">Wishlist</span>
            </Link>
            <button
              type="button"
              className="cart-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open bag, ${count} items`}
            >
              <IconBag size={16} />
              Bag
              <span className={`cart-count${bump ? ' bump' : ''}`}>{count}</span>
            </button>
          </div>
        </div>
      </header>
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
