# Adom Stores — Brand Spec

Sample/demo online shop, Accra. African fashion boutique, one shop.
**Positioning: fresh, dependable everyday fashion.** The boutique next door, online:
see the price, check the stock, order in minutes. Nothing fancy, everything reliable.

## Logo

**File:** `components/Logo.tsx` — inline SVG (text, no binary assets), exports
`LogoMark` (mark only) and `Logo` (mark + wordmark). The logo is the recognition
anchor: it is the one element that must look the same everywhere.

**The mark.** A deep-green rounded square carrying a custom-drawn "A". The A is
built from two strokes, and its crossbar is a small roof peak — the roof is
the hook that makes the mark Adom's instead of a generic letter badge. Never redraw the A as a font letter,
never put it in a plain coloured rectangle, never stretch or recolour it.

```svg
<!-- Light variant (white / cream backgrounds) -->
<svg width="38" height="38" viewBox="0 0 64 64" role="img" aria-label="Adom Stores logo">
  <rect x="2" y="2" width="60" height="60" rx="16" fill="#1B5E3B" />
  <path d="M20 47 L32 17 L44 47" fill="none" stroke="#FFFFFF"
        stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M25.5 37.5 L32 31 L38.5 37.5" fill="none" stroke="#FFFFFF"
        stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
</svg>

<!-- Dark variant (deep-green footer / dark surfaces): cream badge, green A -->
<!-- Same paths, badge fill #FAF7F2, strokes #1B5E3B -->
```

**Wordmark.** `Adom` + green full stop (`Adom.`), Syne ExtraBold (800),
letter-spacing −0.02em. On dark surfaces the wordmark is cream with an amber
`#E3C65C` full stop. The header shows the mark + `Adom` only — **never the full
business name spelled out as header text**. The footer band carries the dark
variant.

**Clear space:** at least the height of the roof peak on all sides.
**Minimum size:** 24px mark, 16px wordmark.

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
| Cream | `#FAF7F2` | Page tint, search field, dark-logo badge |
| Cream dark | `#F0E9DC` | Hover fills |
| White | `#FFFFFF` | Page base (the cream base read as the old template — pages are white now) |
| Ink | `#1C1A17` | Text |
| Muted | `#5F594F` | Secondary text (4.5:1+ on white) |
| Line | `#E7DFD3` | Borders |
| Amber 400 — badges only | `#C9A227` | "New" badges, cart count — never body text on white, never the logo |
| Amber 600 | `#7A5C00` | Badge text on amber-soft |
| WhatsApp | `#25D366` | WhatsApp button only |
| Danger | `#B3261E` | Errors, out-of-stock |

Neutral scale (warm, tinted toward green): 50 `#FAF8F5`, 100 `#F3EFE8`,
200 `#E7DFD3`, 300 `#D8CFC0`, 400 `#B4A894`, 500 `#8A7F6D`, 600 `#6B655C`,
700 `#4A443C`, 800 `#2E2A25`, 900 `#1C1A17`.

## Typography

**Syne (display) + Manrope (body/UI)** — the rebuild pairing (Dec 2026, Demo
Rebuild Plan). Syne is the bold fashion-editorial display face; Manrope is the
refined sans for body and UI. Google Fonts via CSS `@import` in `globals.css`:
`https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Manrope:wght@400;500;600;700;800&display=swap`.
Never `next/font/google`, never binary font files.

- Display / headings: Syne 700/800, tight tracking (−0.02 to −0.03em), line-height
  1.08–1.2. Hero is fluid: `clamp(1.9rem, 1.2rem + 3.2vw, 3rem)`.
- Body: Manrope 400/500, 16px, line-height 1.55.
- Labels / eyebrows: Manrope 700–800, 0.78rem, letter-spacing 0.07–0.08em, uppercase.
- Prices: Manrope 800, tabular figures where they stack (KPIs, totals).
- Sentence case for UI text. Uppercase only for rare, purposeful labels.

## Radius, shadow, spacing

- Radius: sm 8px (inputs, thumbs), md 12px (cards, buttons), lg 16px (panels,
  tiles), xl 20px (hero media, modals), full 999px (chips, pills, cart button).
- Shadow: rest `0 1px 3px rgba(28,26,23,.06)`, raised `0 6px 20px rgba(28,26,23,.09)`,
  overlay `0 18px 48px rgba(28,26,23,.22)`.
- Spacing: 4px base scale — 4, 8, 12, 16, 24, 32, 48, 64. One radius system,
  one shadow system, generous whitespace.

## Motion

Transform/opacity only. Entries ease-out `cubic-bezier(0.16,1,0.3,1)`; modals
spring `cubic-bezier(0.34,1.4,0.64,1)`. UI feedback 150ms, panels/drawers
220–320ms. Card hover lift + photo zoom, staggered grid entry (55ms steps),
cart-count bump on add. Full `prefers-reduced-motion` support — all motion
collapses to instant.

## Voice

**Friendly, plain-spoken, trustworthy.** Write like a helpful shopkeeper, not
a brand deck. Short sentences, plain verbs, prices up front.

- Words it uses: everyday, reliable, good value, see the price, no DM needed,
  fresh stock, ready in 1 hour, pay on delivery.
- Words it never uses: luxury, premium, exclusive, curated, posh, amazing,
  unbelievable, seamless, elevate, "best ever" hype.
- "Best price" is allowed only as a concrete value promise (sale prices), never
  as decoration.
- Buttons say what happens: "Add to bag", "Shop New In", "Shop the Look",
  "Track your order". No clever CTAs.
- "We" in customer-facing copy; never ask the customer for their logo or colours.

## Usage rules

1. Logo mark + `Adom` wordmark in the header on every page; full name only in
   the footer and the sample bar.
2. Amber is for badges only. Never amber buttons, amber headings, amber logo.
3. WhatsApp green is for the WhatsApp button only.
4. Real Pexels photos only (each verified HTTP 200 before use); no gradients
   as product imagery — gradients are only a loading fallback behind photos.
5. Prices in GH₵ with thousand separators, exactly as in `lib/data.ts`.
   No Nosyra prices anywhere in the demo.
6. Cart/checkout is a drawer + modal, never a separate route (the `/cart`
   page stays as the full-page checkout for direct visits).
7. Demo login `demo@adomstores.com` / `demo123` is shown on the `/admin` page
   and must keep working.

## How Adom differs from the other demos

- Glow & Grace (salon): warm pink, serif display, booking calendar.
- Mensah & Co (legal/accounting): navy `#0F2A44` + gold, Georgia display.
- Adwoa's Kitchen (food): terracotta `#E96832` + deep green, ordering flow.
- **Adom: deep green + white + cream, Syne + Manrope, photo-first product grid,
  plain-spoken value copy.** No serif, no pink, no navy, no terracotta.
