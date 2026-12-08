// Adom Stores logo — inline SVG (text, no binary assets).
// The mark: a deep-green rounded square carrying a custom-drawn "A" whose
// crossbar is a small roof peak. Never redraw the A as a font letter,
// never put it in a plain coloured rectangle, never stretch or recolour it.
export function LogoMark({ size = 38, dark = false }: { size?: number; dark?: boolean }) {
  const badge = dark ? '#FAF7F2' : '#1B5E3B';
  const stroke = dark ? '#1B5E3B' : '#FFFFFF';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Adom Stores logo">
      <rect x="2" y="2" width="60" height="60" rx="16" fill={badge} />
      <path
        d="M20 47 L32 17 L44 47"
        fill="none"
        stroke={stroke}
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 37.5 L32 31 L38.5 37.5"
        fill="none"
        stroke={stroke}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="logo">
      <LogoMark dark={dark} />
      <span className={dark ? 'logo-word logo-word-dark' : 'logo-word'}>
        Adom<span>.</span>
      </span>
    </span>
  );
}
