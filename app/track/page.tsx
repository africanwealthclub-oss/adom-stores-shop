'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Header from '../../components/Header';
import { ORDER_STAGES, formatGHS } from '../../lib/data';
import { Order, getOrder } from '../../lib/store';

function TrackInner() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const q = searchParams.get('order');
    if (q) {
      setQuery(q);
      setOrder(getOrder(q) ?? null);
    }
  }, [searchParams]);

  function handleLookup(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setOrder(getOrder(query) ?? null);
  }

  const stageIndex =
    order && order.status !== 'Cancelled'
      ? ORDER_STAGES.indexOf(order.status as (typeof ORDER_STAGES)[number])
      : -1;

  return (
    <main className="wrap" id="main">
      <h1 className="page-title">Track your order</h1>
      <p className="page-sub">
        Enter your order number (e.g. ADS-2026-1042) and see where your order is — no
        need to call the shop.
      </p>
      <form onSubmit={handleLookup} style={{ display: 'flex', gap: 10, maxWidth: 520 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ADS-2026-…"
          style={{
            flex: 1,
            border: '1px solid var(--line)',
            borderRadius: 9,
            padding: '10px 12px',
          }}
          aria-label="Order number"
        />
        <button className="btn btn-primary" type="submit">
          Track
        </button>
      </form>

      {order === null && (
        <div className="panel" style={{ marginTop: 18 }}>
          <b>We could not find that order number.</b>
          <p className="muted" style={{ margin: '6px 0 0' }}>
            Check the number on your confirmation — it starts with ADS-2026. Orders in
            this demo live in the same browser they were placed in.
          </p>
        </div>
      )}

      {order && order.status === 'Cancelled' && (
        <div className="panel" style={{ marginTop: 18 }}>
          <b>Order {order.number} was cancelled.</b>
          <p className="muted" style={{ margin: '6px 0 0' }}>
            If this was a mistake, WhatsApp the shop and we will help you place it again.
          </p>
        </div>
      )}

      {order && order.status !== 'Cancelled' && (
        <div className="panel" style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <div>
              <b style={{ fontSize: '1.05rem' }}>{order.number}</b>
              <p className="muted" style={{ margin: '4px 0 0' }}>
                {order.name} · {order.items.length} item(s) · Total{' '}
                {formatGHS(order.total)} · {order.deliveryLabel}
              </p>
            </div>
            <span className="status-pill">{order.status}</span>
          </div>
          <ul className="timeline">
            {ORDER_STAGES.map((stage, i) => {
              const log = order.statusLog.find((s) => s.status === stage);
              const done = i < stageIndex || (i === stageIndex && stage === order.status);
              const isNow = i === stageIndex;
              return (
                <li key={stage} className={done || isNow ? 'done' : ''}>
                  <span className="dot" />
                  <b>{stage}</b>
                  <span>
                    {log
                      ? new Date(log.at).toLocaleString('en-GH', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : isNow
                        ? 'In progress'
                        : 'Not yet reached'}
                  </span>
                </li>
              );
            })}
          </ul>
          <div style={{ marginTop: 8 }}>
            <Link href="/customer" className="link-btn">
              See all my orders →
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}

export default function TrackPage() {
  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo order tracking.
      </div>
      <Header />
      <Suspense>
        <TrackInner />
      </Suspense>
    </>
  );
}
