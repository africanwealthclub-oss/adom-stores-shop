# Adom Stores — Accra (SAMPLE African fashion boutique demo)

A sample African fashion e-commerce boutique demo for Ghana — built for a
Nosyra Digital Loom video. **All data is sample data. This is not a real shop.**
Rebuilt from scratch Dec 2026 (FigCraft design in `design/adom.figcraft`):
fashion only — no construction materials anywhere.

- 20 fashion products: Ankara dresses, Kente, smocks, fabrics, headwraps, men's wear, accessories
- Named creators per product, fabric names in titles, size guide, fabric & care details
- Searchable catalogue with prices in cedis, stock status, filters (category, size, fabric, price, sort)
- Product pages with gallery, variants, quantity, delivery estimate, Add to Bag,
  Order on WhatsApp, wishlist, reviews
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
