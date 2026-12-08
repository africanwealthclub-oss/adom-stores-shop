'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { ORDER_STAGES, formatGHS } from '../../lib/data';
import { getOrder, type Order } from '../../lib/store';

export default function TrackPage() {
  const [number, setNumber] = useState('');
  const [order, setOrder] = useState<Order | undefined | null>(null);

  useEffect(() => {
    // Read ?order= from the URL on mount (client-only, no Suspense needed).
    const o = new URLSearchParams(window.location.search).get('order');
    if (o) {
      setNumber(o);
      setOrder(getOrder(o) ?? undefined);
    }
  }, []);

  const lookUp = (e: React.FormEvent) => {
    e.preventDefault();
    setOrder(getOrder(number) ?? undefined);
  };

  const stageIndex = order ? ORDER_STAGES.indexOf(order.status as (typeof ORDER_STAGES)[number]) : -1;

  return (
    <>
      <Header />
      <main id="main" className="wrap">
        <h1 className="page-title">Track your order</h1>
        <p className="page-sub">Enter your order number — it looks like ADS-2026-1234.</p>

        <form onSubmit={lookUp} style={{ display: 'flex', gap: 8, maxWidth: 520 }}>
          <div className="field" style={{ flex: 1, marginBottom: 0 }}>
            <label htmlFor="track-no" className="sr-only">
              Order number
            </label>
            <input
              id="track-no"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              placeholder="ADS-2026-…"
              autoComplete="off"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Track
          </button>
        </form>

        {order === undefined && number.trim() !== '' && (
          <div className="panel empty" style={{ marginTop: 16 }}>
            <h2>No order with that number</h2>
            <p>Check the number and try again — orders are saved in the browser they were placed from.</p>
          </div>
        )}

        {order && (
          <div className="panel" style={{ marginTop: 16 }}>
            <h2>{order.number}</h2>
            <p>
              {order.name} · Total <b>{formatGHS(order.total)}</b> · {order.deliveryLabel}
            </p>
            <ol className="timeline">
              {ORDER_STAGES.map((stage, i) => {
                const done = i < stageIndex || order.status === 'Delivered';
                const now = i === stageIndex && order.status !== 'Delivered';
                const log = order.statusLog.find((l) => l.status === stage);
                return (
                  <li key={stage} className={done ? 'done' : now ? 'now' : ''}>
                    <span className="dot" aria-hidden="true" />
                    <b>{stage}</b>
                    <span>
                      {log
                        ? new Date(log.at).toLocaleString('en-GH', { dateStyle: 'medium', timeStyle: 'short' })
                        : now
                          ? 'In progress'
                          : 'Pending'}
                    </span>
                  </li>
                );
              })}
            </ol>
            {order.status === 'Cancelled' && (
              <p style={{ color: 'var(--color-danger)', fontWeight: 700 }}>This order was cancelled.</p>
            )}
            <p style={{ marginTop: 12 }}>
              <Link className="link-btn" href="/customer">
                View in My orders
              </Link>
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
