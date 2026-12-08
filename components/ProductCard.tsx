'use client';

import { useState } from 'react';
import Link from 'next/link';
import { formatGHS, type Product } from '../lib/data';
import { addToCart, isWishlisted, toggleWishlist } from '../lib/store';
import { IconHeart, IconHeartFill } from './icons';

export default function ProductCard({ product }: { product: Product }) {
  const [wished, setWished] = useState(() => isWishlisted(product.id));
  const [added, setAdded] = useState(false);

  const onWish = () => {
    setWished(toggleWishlist(product.id));
  };

  const onAdd = () => {
    addToCart(product.id, product.variants?.[0] ?? 'One size', 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <Link className="tile" href={`/product/${product.id}`} aria-label={product.name}>
        <img src={product.photo} alt={product.name} loading="lazy" />
        {product.photo2 && (
          <img className="tile-img-2" src={product.photo2} alt="" aria-hidden="true" loading="lazy" />
        )}
        <span className="card-badges">
          {product.badge && <span className="badge new">{product.badge}</span>}
          {product.stock === 'low' && <span className="badge low">Only a few left</span>}
        </span>
      </Link>
      <button
        type="button"
        className={`wish-btn${wished ? ' wished' : ''}`}
        onClick={onWish}
        aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        aria-pressed={wished}
      >
        {wished ? <IconHeartFill size={17} /> : <IconHeart size={17} />}
      </button>
      <div className="body">
        <span className="cat">{product.category}</span>
        <h3>
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="creator">by {product.designer}</p>
        <div className="price-row">
          <span className="price">{formatGHS(product.price)}</span>
          {product.compareAt && <span className="compare-at">{formatGHS(product.compareAt)}</span>}
          <span className="unit">{product.unit}</span>
        </div>
        <div className="card-actions">
          <button type="button" className="btn btn-primary add-btn" onClick={onAdd}>
            {added ? 'Added ✓' : 'Add to bag'}
          </button>
        </div>
      </div>
    </article>
  );
}
