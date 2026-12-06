# Adom Stores — Accra (SAMPLE online shop demo)

A generic online shop demo for building-materials suppliers & fashion
boutiques in Ghana — built for a Nosyra Digital Loom video. **All data is
sample data. This is not a real shop.**

- Two departments: Building Materials + Fashion
- Searchable catalogue with prices in cedis, stock status, filters
- Product pages with variants, quantity, delivery estimate, Add to Cart,
  Order on WhatsApp, and "Request a bulk quote" on materials
- Cart + checkout (MoMo / pay on delivery / pay in store), order number +
  tracking link
- Order tracking: Received → Packed → Out for delivery → Delivered
- Permanent "New In" section; sold-out items stay visible with a waitlist
- `/admin` — demo login shown on the page (demo@adomstores.com / demo123):
  orders, products, customers, quote requests
- `/customer` — "My orders" with tracking (browser-local demo)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Cart and orders are stored in the browser's localStorage, so the public
shop, admin and customer views share state in the same browser.
