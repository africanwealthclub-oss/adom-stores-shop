'use client';

/**
 * Adom Stores logo — inline SVG (text, so it can be pushed).
 *
 * The mark: a deep-green rounded square carrying a custom-drawn "A".
 * The A is built from two strokes, and its crossbar is a small roof peak —
 * the shop sells building materials for the house, and the roof is the
 * recognition hook that makes the mark Adom's, not a generic letter badge.
 *
 * Variants:
 * - light: green badge + white A — for white / cream backgrounds.
 * - dark:  cream badge + green A — for the deep-green footer and dark surfaces.
 *
 * Usage rules (see brand-spec.md):
 * - The header shows the mark + the "Adom" wordmark only — never the full
 *   business name spelled out as header text.
 * - Amber appears in badges only — never in the logo.
 * - Never recolour, stretch, or redraw the A; use LogoMark / Logo as-is.
 */

export type LogoVariant = 'light' | 'dark';

const BADGE: Record<LogoVariant, string> = {
  light: '#1B5E3B',
  dark: '#FAF7F2',
};

const INK: Record<LogoVariant, string> = {
  light: '#FFFFFF',
  dark: '#1B5E3B',
};

export function LogoMark({
  variant = 'light',
  size = 38,
  label = 'Adom Stores logo',
}: {
  variant?: LogoVariant;
  size?: number;
  label?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={label}
      style={{ flexShrink: 0, display: 'block' }}
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill={BADGE[variant]} />
      {/* A — two strokes, apex at the roofline */}
      <path
        d="M20 47 L32 17 L44 47"
        fill="none"
        stroke={INK[variant]}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crossbar as a roof peak */}
      <path
        d="M25.5 37.5 L32 31 L38.5 37.5"
        fill="none"
        stroke={INK[variant]}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  variant = 'light',
  size = 38,
}: {
  variant?: LogoVariant;
  size?: number;
}) {
  return (
    <span className="logo">
      <LogoMark variant={variant} size={size} />
      <span className={'logo-word' + (variant === 'dark' ? ' logo-word-dark' : '')}>
        Adom<span>.</span>
      </span>
    </span>
  );
}
