# Adom Stores — Accra (SAMPLE demo)

Sample African fashion boutique demo: Ankara dresses, Kente, smocks, fabrics,
headwraps, men's wear and accessories. Prices in Ghana cedis (GH₵). All data is
sample only — no real shop, no real orders, no real payments.

Rebuilt from scratch in December 2026 with the Nosyra Web Development Workflow v3
and the FigCraft-first design in `../design/` (see `../GATE_LOG.md`).

## What is in the shop

- Home: full-bleed editorial hero, category tiles, Trending Now, shop-all grid
  with category / designer / search filters, featured designer story, lookbook
  banner, trust strip, named-customer reviews, newsletter, deep footer.
- Product pages: photo gallery, variant selector (size / colourway / print),
  size guide, fabric & care, delivery & returns, WhatsApp enquiry, related
  products, sticky buy bar on mobile.
- Bag: slide-over drawer with quantity steppers and free-Accra-delivery progress.
- Checkout: 4-step stepper (Cart → Delivery → Payment → Confirm), delivery
  options (Accra 1–2 days GH₵15, free over GH₵300; Nationwide 3–5 days GH₵35;
  free pick-up in Osu), payment by MTN MoMo, Telecel Cash or card.
- Orders are saved in the browser (localStorage): track them at `/track`,
  see them at `/customer`, manage them at `/admin`.
- Admin demo login: `demo@adomstores.com` / `demo123`.

## Stack

Next.js 14 (App Router) + React 18 + TypeScript + Tailwind CSS v4.
No database, no backend — the demo runs entirely in the browser.
Fonts via CSS `@import` (Cormorant display + Montserrat body). Icons are
Bootstrap Icons 1.11.3, inlined as React components (`components/icons.tsx`).
Photos are real Pexels stock photos, each verified HTTP 200 before use.

## Run it

```bash
npm install
npm run build
npm start
```

## Design

- FigCraft file: `../design/adom-stores.figcraft` (Home Desktop, PDP Desktop,
  Checkout Desktop, Home Phone) with PNG previews in `../design/previews/`.
- Tokens: `app/globals.css` (`@theme`). Brand deep green `#1B5E3B`, white base,
  cream sections, amber `#C9A227` for badges only.
- Brand spec: `brand-spec.md`.
