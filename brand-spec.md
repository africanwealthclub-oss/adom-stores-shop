# Adom Stores — Brand Spec (rebuild, Dec 2026)

Sample/demo online shop, Accra. African fashion boutique, one shop.
**Positioning: fresh, dependable everyday fashion.** The boutique next door, online:
see the price, check the stock, order in minutes. Nothing fancy, everything reliable.

Replaces the previous spec (Syne + Manrope). This rebuild uses Cormorant + Montserrat,
per the FigCraft design in `../design/`.

## Logo

**File:** `components/Logo.tsx` — inline SVG (text, no binary assets). The logo is the
recognition anchor: it is the one element that must look the same everywhere.

**The mark.** A deep-green rounded square carrying a custom-drawn "A". The A is
built from two strokes, and its crossbar is a small roof peak — the roof is
the hook that makes the mark Adom's instead of a generic letter badge. Never redraw the A as a font letter,
never put it in a plain coloured rectangle, never stretch or recolour it.

**Wordmark.** `Adom` + green full stop (`Adom.`), Cormorant Bold (700).
On dark surfaces the wordmark is cream with an amber `#E3C65C` full stop. The header shows the mark + `Adom` only — **never the full
business name spelled out as header text**. The footer band carries the dark
variant.

## Colour

Single source of truth: `@theme` in `app/globals.css` (Tailwind v4 tokens).
No hex values in components — use the tokens.

| Token | Hex | Role |
|---|---|---|
| Green 600 — primary | `#1B5E3B` | Buy actions, links, active states, logo badge |
| Green 700 | `#134A2E` | Primary hover |
| Green 800 — deep | `#0E3B22` | Footer band, dark surfaces, dark logo ground |
| Green 900 | `#082A17` | Deepest ground |
| Green 500 | `#2F7A4E` | Mid green |
| Green 50 (soft) | `#EEF5EF` | Tinted backgrounds, focus rings |
| Cream | `#FAF7F2` | Section tint, search field, dark-logo badge |
| Cream dark | `#F0E9DC` | Hover fills |
| White | `#FFFFFF` | Page base |
| Ink | `#14261C` | Text |
| Muted | `#5C6B60` | Secondary text |
| Line | `#E7E7E2` | Borders |
| Amber 400 — badges only | `#C9A227` | "New In" / "Bestseller" badges, cart count — never body text on white, never the logo |
| Amber 600 | `#7A5C00` | Badge text on amber-soft |

## Typography

**Cormorant (display) + Montserrat (body/UI)** — the rebuild pairing (Dec 2026).
Cormorant is the editorial serif for headings and the hero; Montserrat is the
clean sans for body and UI. Google Fonts via CSS `@import` in `globals.css`.
Never `next/font/google`, never binary font files.

- Display / headings: Cormorant 700, tight tracking, line-height 1.05–1.2.
  Hero is fluid: `clamp(2.4rem, 1.5rem + 3.8vw, 3.8rem)`.
- Body: Montserrat 400/500, 16px, line-height 1.55.
- Labels / eyebrows: Montserrat 800, 0.78rem, letter-spacing 0.08em, uppercase.
- Prices: Montserrat 800, tabular figures where they stack (totals).
- Sentence case for UI text. Uppercase only for rare, purposeful labels.

## Radius, shadow, spacing

- Radius: sm 8px (inputs, thumbs), md 12px (cards, buttons), lg 16px (panels,
  tiles), xl 20px (hero media, modals), full 999px (chips, pills, cart button).
- Shadow: rest `0 1px 3px rgba(20,38,28,.06)`, raised `0 6px 20px rgba(20,38,28,.09)`,
  overlay `0 18px 48px rgba(20,38,28,.22)`.
- Spacing: 4px base scale — 4, 8, 12, 16, 24, 32, 48, 64.

## Motion

Transform/opacity only. Entries ease-out `cubic-bezier(0.16,1,0.3,1)`; modals
spring `cubic-bezier(0.34,1.4,0.64,1)`. UI feedback 150ms, panels/drawers
220–320ms. Card hover lift + photo zoom, staggered grid entry, cart-count bump
on add. Full `prefers-reduced-motion` support.

## Icons

Bootstrap Icons 1.11.3 (MIT), inlined as React components in
`components/icons.tsx`. One icon set, one fill style, sizes 16/20/24.

## Voice

**Friendly, plain-spoken, trustworthy.** Write like a helpful shopkeeper, not
a brand deck. Short sentences, plain verbs, prices up front.

- Words it uses: everyday, reliable, good value, see the price, no DM needed,
  fresh stock, ready in 1 hour, pay on delivery.
- Words it never uses: luxury, premium, exclusive, curated, posh, amazing,
  unbelievable, seamless, elevate, "best ever" hype.
- Buttons say what happens: "Add to bag", "Shop New In", "Track your order".
  No clever CTAs.
- "We" in customer-facing copy; never ask the customer for their logo or colours.

## Usage rules

1. Logo mark + `Adom` wordmark in the header on every page; full name only in
   the footer and the sample bar.
2. Amber is for badges only. Never amber buttons, amber headings, amber logo.
3. Real Pexels photos only (each verified HTTP 200 before use); no gradients
   as product imagery — gradients are only a loading fallback behind photos.
4. Prices in GH₵ with thousand separators, exactly as in `lib/data.ts`.
   No Nosyra prices anywhere in the demo.
5. No ratings or review counts anywhere — reviews are named-customer quotes
   only, so the shop never invents a statistic.
6. Cart/checkout is a drawer + the `/cart` checkout page with the 4-step stepper.
7. Demo login `demo@adomstores.com` / `demo123` is shown on the `/admin` page
   and must keep working.
