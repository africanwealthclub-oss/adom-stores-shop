'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product, STOCK_LABEL, formatGHS } from '../lib/data';
import { addToCart } from '../lib/store';

export default function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const out = product.stock === 'out';

  function handleAdd() {
    addToCart(product.id, product.variants ? product.variants[0] : 'Standard', 1);
    setAdded(true);
    window.dispatchEvent(new Event('adom-cart-open'));
    window.setTimeout(() => setAdded(false), 2500);
  }

  return (
    <article className="product-card">
      <Link href={'/product/' + product.id} className="tile" style={{ background: product.tile }} aria-label={'View ' + product.name}>
        <img src={product.photo} alt={product.name} loading="lazy" />
        <span
          className={
            'badge ' +
            (product.stock === 'low' ? 'low' : product.stock === 'out' ? 'out' : '')
          }
          style={product.isNew && product.stock !== 'out' ? { background: 'var(--color-gold)', color: 'var(--ink)' } : undefined}
        >
          {product.isNew && product.stock !== 'out' ? 'New · ' : ''}
          {STOCK_LABEL[product.stock]}
        </span>
      </Link>
      <div className="body">
        <span className="cat">{product.category}</span>
        <h3>
          <Link href={'/product/' + product.id}>{product.name}</Link>
        </h3>
        <div className="price-row">
          <span className="price">{formatGHS(product.price)}</span>
          <span className="unit">{product.unit}</span>
        </div>
        <div className="card-actions">
          {out ? (
            <Link href={'/product/' + product.id} className="btn btn-sm add-btn">
              Join waitlist
            </Link>
          ) : (
            <button
              className="btn btn-primary btn-sm add-btn"
              onClick={handleAdd}
              aria-label={'Add ' + product.name + ' to cart'}
            >
              {added ? 'Added ✓' : 'Add to cart'}
            </button>
          )}
          <Link href={'/product/' + product.id} className="btn btn-sm" aria-label={'View details of ' + product.name}>
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
