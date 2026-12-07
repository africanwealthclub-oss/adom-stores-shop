'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product, STOCK_LABEL, formatGHS } from '../lib/data';
import { addToCart, isWishlisted, toggleWishlist } from '../lib/store';

export default function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  const [wished, setWished] = useState(false);
  const out = product.stock === 'out';
  const salePct = product.compareAt
    ? Math.round((1 - product.price / product.compareAt) * 100)
    : 0;

  useEffect(() => {
    setWished(isWishlisted(product.id));
  }, [product.id]);

  function handleAdd() {
    addToCart(product.id, product.variants ? product.variants[0] : 'Standard', 1);
    setAdded(true);
    window.dispatchEvent(new Event('adom-cart-open'));
    window.setTimeout(() => setAdded(false), 2500);
  }

  function handleWish(e: React.MouseEvent) {
    e.preventDefault();
    setWished(toggleWishlist(product.id));
  }

  return (
    <article className="product-card">
      <Link href={'/product/' + product.id} className="tile" style={{ background: product.tile }} aria-label={'View ' + product.name}>
        <img src={product.photo} alt={product.name} loading="lazy" />
        {product.photo2 && <img src={product.photo2} alt="" aria-hidden="true" loading="lazy" className="tile-img-2" />}
        <span className="tile-word" aria-hidden="true">{product.tileWord}</span>
        <span className="card-badges">
          {product.isNew && product.stock !== 'out' && <span className="badge badge-new">New</span>}
          {salePct > 0 && <span className="badge badge-sale">−{salePct}%</span>}
          {product.stock === 'low' && <span className="badge low">Only a few left</span>}
          {product.stock === 'out' && <span className="badge out">Out of stock</span>}
        </span>
        <button
          type="button"
          className={'wish-btn' + (wished ? ' wished' : '')}
          onClick={handleWish}
          aria-label={wished ? 'Remove ' + product.name + ' from wishlist' : 'Save ' + product.name + ' to wishlist'}
          aria-pressed={wished}
        >
          {wished ? '♥' : '♡'}
        </button>
      </Link>
      <div className="body">
        <span className="cat">{product.category} · {product.fabric}</span>
        <h3>
          <Link href={'/product/' + product.id}>{product.name}</Link>
        </h3>
        <p className="creator">by {product.creator}</p>
        <p className="rating" aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}>
          {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}{' '}
          <span>{product.rating.toFixed(1)} ({product.reviews})</span>
        </p>
        <div className="price-row">
          <span className="price">{formatGHS(product.price)}</span>
          {product.compareAt && <span className="compare-at">{formatGHS(product.compareAt)}</span>}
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
              aria-label={'Add ' + product.name + ' to bag'}
            >
              {added ? 'Added ✓' : 'Add to bag'}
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
