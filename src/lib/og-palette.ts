/**
 * The Loom tokens as sRGB hex, for Open Graph images only.
 *
 * `next/og` renders through Satori, which resolves no CSS custom properties,
 * so an OG image cannot read `tokens.css`. These are the same eight colours,
 * converted once from their OKLCH definitions. Nothing else in the project
 * may import this file: every surface the browser paints reads the tokens.
 *
 * If a token changes, change it here in the same commit.
 */
export const OG = {
  paper: "#f4f0e6", // --color-paper   oklch(95.5% 0.014 85)
  paper2: "#ece4d5", // --color-paper-2 oklch(92% 0.022 84)
  paper3: "#d9ccb7", // --color-paper-3 oklch(85% 0.032 80)
  ink: "#1d1713", // --color-ink     oklch(21% 0.012 60)
  ink2: "#352f2a", // --color-ink-2   oklch(31% 0.012 60)
  muted: "#5e5650", // --color-muted   oklch(46% 0.014 62)
  rule: "#cec6b8", // --color-rule    oklch(83% 0.022 84)
  accent: "#1d3172", // --color-accent  oklch(34% 0.115 267)
} as const;
