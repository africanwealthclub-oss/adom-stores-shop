'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import { ORDER_STAGES, formatGHS, getProduct } from '../../lib/data';
import { Order, cancelOrder, loadOrders } from '../../lib/store';

export default function CustomerPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const load = () => setOrders(loadOrders());
    load();
    window.addEventListener('adom-store', load);
    return () => window.removeEventListener('adom-store', load);
  }, []);

  return (
    <>
      <div className="sample-bar">
        <b>SAMPLE SHOP</b> — demo customer view. Orders live in this browser only.
      </div>
      <Header />
      <main className="wrap" id="main">
        <h1 className="page-title">My orders</h1>
        <p className="page-sub">
          Orders you place in this browser appear here, with live tracking. In the real
          shop, this is where a customer checks their order instead of calling you.
        </p>
        <p className="note">
          Demo account (same as admin): demo@adomstores.com / demo123 — no sign-in is
          needed on this demo page; orders are stored in this browser only.
        </p>
        {orders.length === 0 ? (
          <div className="panel empty">
            <h2>No orders yet.</h2>
            <p>Place a demo order from the shop and it will show up here with tracking.</p>
            <Link href="/" className="btn btn-primary">
              Start shopping
            </Link>
          </div>
        ) : (
          orders.map((o) => {
            const stageIndex =
              o.status === 'Cancelled'
                ? -1
                : ORDER_STAGES.indexOf(o.status as (typeof ORDER_STAGES)[number]);
            const canCancel = o.status === 'Received' || o.status === 'Packed';
            return (
              <div className="order-card" key={o.id}>
                <div className="oc-head">
                  <b>{o.number}</b>
                  <span
                    className={
                      'status-pill ' +
                      (o.status === 'Packed'
                        ? 'packed'
                        : o.status === 'Out for delivery'
                          ? 'out'
                          : o.status === 'Delivered'
                            ? 'delivered'
                            : o.status === 'Cancelled'
                              ? 'cancelled'
                              : '')
                    }
                  >
                    {o.status}
                  </span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {o.items.map((i) => {
                    const p = getProduct(i.productId);
                    return (
                      <li
                        key={i.productId + i.variant}
                        style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}
                      >
                        {p && (
                          <img
                            src={p.photo}
                            alt=""
                            style={{ width: 44, height: 44, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                            loading="lazy"
                          />
                        )}
                        <span>
                          {i.qty} × {i.name} ({i.variant}) — {formatGHS(i.price * i.qty)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <p className="muted" style={{ margin: '4px 0' }}>
                  Total {formatGHS(o.total)} · {o.deliveryLabel} · {o.paymentLabel} ·{' '}
                  {new Date(o.createdAt).toLocaleString('en-GH', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
                {o.status !== 'Cancelled' && (
                  <ul className="timeline">
                    {ORDER_STAGES.map((stage, i) => {
                      const log = o.statusLog.find((s) => s.status === stage);
                      const done = i <= stageIndex;
                      return (
                        <li key={stage} className={done ? 'done' : ''}>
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
                              : 'Not yet reached'}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
                  <Link href={'/track?order=' + o.number} className="btn btn-sm">
                    Track this order
                  </Link>
                  {canCancel && (
                    <button
                      className="btn btn-sm"
                      onClick={() => {
                        if (window.confirm('Cancel order ' + o.number + '?')) cancelOrder(o.id);
                      }}
                    >
                      Cancel order
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </main>
    </>
  );
}
