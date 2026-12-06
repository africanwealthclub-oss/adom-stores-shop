'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cartCount } from '../lib/store';
import { SHOP_NAME } from '../lib/data';

export default function Header({ onSearch }: { onSearch?: (q: string) => void }) {
  const [count, setCount] = useState(0);
  const [q, setQ] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setCount(cartCount());
    update();
    window.addEventListener('adom-store', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('adom-store', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          {SHOP_NAME} <span>· Accra</span>
          <small>Building Materials &amp; Fashion</small>
        </Link>
        {pathname === '/' && (
          <div className="header-search">
            <span>⌕</span>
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
        <nav className="header-links">
          <Link href="/customer">My orders</Link>
          <Link href="/track">Track order</Link>
        </nav>
        <Link href="/cart" className="cart-btn">
          Cart <span className="cart-count">{count}</span>
        </Link>
      </div>
    </header>
  );
}
