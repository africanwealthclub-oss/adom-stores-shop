# Adom Stores v2 — Gate Notes (7 Dec 2026, no live browser available)

## FigCraft design review (web-design-reviewer gate)
File: `design/adom-v2.figcraft` — 202 nodes, 3 top-level frames
(Homepage 1440×3996, Product detail 1440×816, Admin dashboard 1440×329),
13 variables, 16 unique images (27 photo placements, all real Pexels).
Exports viewed: `design/exports/Homepage.png`, `Product detail.png`,
`Admin dashboard.png`.

Findings and fixes (all re-rendered and re-viewed):
1. FIXED — Overlay copy frames defaulted to white fill: hero headline, lookbook
   copy and story copy sat on white boxes (headline invisible). Set `fill: "none"`
   on hero/lookbook/story/footer-column frames.
2. FIXED — Hero crop showed fabric only (portrait photo in a 1440×560 band).
   Placed the w=1600 portrait at 1440×2160, y=-200: the smiling woman's face
   now shows. Lookbook likewise offset (y=-450) so a face shows.
3. FIXED — Category/gram labels clipped at the left frame edge. Added
   12px left padding to tile and gram frames.
4. FIXED (the known defect) — "Meet the creators" paragraph: explicit 560px
   text column, sizingH fill, lineHeight 155% — fully inside its frame in the
   final render.
5. FIXED — Footer columns rendered as a white band (container frame fill).
   Set `fill: "none"` on the footer-columns frame; columns now read on deep green.
- PASS — Real photos in every slot (hero, story, lookbook, 7 tiles, 8 product
  cards, 4 gram tiles, PDP gallery + thumbs). No colour blocks as imagery.
- PASS — No clipped text in the final renders. Reads like Afrikrea/ASOS.
- NOTE — Syne/Manrope are named on all 108 text layers but FigCraft has no
  Google Fonts installed, so renders use a fallback face. Real fonts are
  verified on the live site (globals.css @import), not in FigCraft — per plan.

## Accessibility audit (accessibility-auditor gate, code-level)
- Skip link present (layout.tsx). One h1 per rendered page (admin/cart render
  one at a time; their two h1s are in mutually exclusive branches).
- Alt text: all product/hero/story/lookbook images have alt; decorative
  second-angle images use alt="" + aria-hidden.
- Icon buttons labelled (bag, wishlist, account, close, quantity steppers,
  gallery thumbs). Form fields labelled (search, filters, checkout, newsletter).
- Drawer/modal: Esc + backdrop click + visible close button; focus moves to the
  close button on open; focus trap added to CartDrawer in this rebuild
  (Tab cycles within the drawer). Size-guide modal: Esc added in this rebuild.
  PARTIAL — size-guide modal has no focus trap yet (owed, minor).
- Reduced motion: full collapse in globals.css (prefers-reduced-motion).
- Contrast: ink #1C1A17 / muted #5F594F on white pass AA; amber #C9A227 used
  for badges only, badge text #7A5C00; white on green 600 #1B5E3B passes AA
  for large/bold text and buttons.
- Touch targets: icon buttons 44px; variant buttons and qty stepper 44px.

## Repo greps (run 7 Dec 2026)
- Construction materials: 0 real references (2 grep hits are the substring
  "cement" inside the word "announcement" in globals.css comments).
- "Inter" font: 0 references (globals.css + brand-spec.md now Syne/Manrope).
- lorem / TODO / FIXME: 0. Nosyra: 0 (no Nosyra prices anywhere).
- Photo 39634272: exactly 1 use — Smock photo2. Agbada now uses 40624656.
- Fonts in built CSS: Syne + Manrope @import present.

## E-commerce checks (ecommerce-systems)
- Money: integer GH₵ throughout (formatGHS, integer totals in store).
- Order items snapshot name + price at placeOrder.
- State machine: Received → Packed → Out for delivery → Delivered (+ Cancelled),
  advanced only via admin "Mark …" buttons.
- Out-of-stock (Block Heel Sandals) blocked from bag; waitlist offered instead.
- Payments: MoMo / pay-on-delivery / pay-in-store in checkout.
- Admin honest empty states ("No orders yet", revenue-by-category explains
  nothing is invented).

## Still owed — live-browser check (this worker has no browser)
Homepage, PDP (gallery/size guide/accordions), filters, bag drawer + checkout
modal, admin login + dashboard, customer orders, 360px phone viewport.
See the parent report for the live URL + checklist.
