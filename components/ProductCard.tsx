'use client';

import Link from 'next/link';
import { Product, STOCK_LABEL, formatGHS } from '../lib/data';
import { addToCart } from '../lib/store';

export default function ProductCard({ product, masonry }: { product: Product; masonry?: boolean }) {
  const out = product.stock === 'out';
  return (
    <article className="product-card">
      <Link href={'/product/' + product.id}>
        <div className="tile" style={{ background: product.tile }}>
          <span className="tile-word">{product.tileWord}</span>
          <span
            className={
              'badge ' +
              (product.stock === 'low' ? 'low' : product.stock === 'out' ? 'out' : '')
            }
            style={product.isNew && product.stock !== 'out' ? { background: 'var(--gold)', color: 'var(--ink)' } : undefined}
          >
            {product.isNew && product.stock !== 'out' ? 'New · ' : ''}
            {STOCK_LABEL[product.stock]}
          </span>
        </div>
      </Link>
      <div className="body">
        <span className="cat">{product.category}</span>
        <Link href={'/product/' + product.id}>
          <h3>{product.name}</h3>
        </Link>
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
              onClick={() =>
                addToCart(product.id, product.variants ? product.variants[0] : 'Standard', 1)
              }
            >
              Add to cart
            </button>
          )}
          <Link href={'/product/' + product.id} className="btn btn-sm">
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
