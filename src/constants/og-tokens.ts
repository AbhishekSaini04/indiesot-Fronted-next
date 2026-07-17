/**
 * THE TWO SANCTIONED HOMES FOR A HEX LITERAL — this file and nothing else (§16.6).
 *
 * PART10: "Never use raw hex values inside components." F9 enforces it. This module
 * is the indirection that honours the rule rather than violating it inline, and it
 * exists because **two consumers cannot read a CSS custom property**:
 *
 * 1. **`opengraph-image.tsx`** — Satori (the renderer behind `ImageResponse`)
 *    implements a CSS subset with **no custom properties and no Tailwind**.
 *    `var(--accent)` is literally unreachable there.
 * 2. **`manifest.ts`** — a JSON manifest has no stylesheet. `theme_color` and
 *    `background_color` must be literal strings.
 *
 * Every value below is COPIED FROM `globals.css` §1, the light theme, and must stay
 * in sync by hand. There is no mechanism to enforce that — a CSS custom property
 * cannot be imported into TypeScript — so **if you change a token in globals.css,
 * change it here too.** That is the cost of the indirection and it is why this file
 * is three values rather than a mirror of the palette.
 *
 * ═══ WHY THE LIGHT THEME, NOT THE DARK ═════════════════════════════════════════
 *
 * An OG image is a PNG. It has no theme, cannot answer `prefers-color-scheme`, and
 * is composited by Slack/X/LinkedIn against their own chrome. PART3 defines two
 * accents (#2563EB light / #3B82F6 dark) and PART1 says "Light-first" — so this is a
 * token SELECTION the documents already rank, not an invention.
 *
 * The same applies to the manifest, which is static and cannot vary by scheme; that
 * is exactly what `viewport.themeColor`'s media array exists for.
 */
export const OG_TOKENS = {
  /** `--bg`, slate-50. The clean field PART6 asks for. */
  bg: '#F8FAFC',
  /**
   * `--ink`, slate-900.
   *
   * NO CONSUMER since OQ-9 closed (2026-07-17). It set the OG card's "IndieSoft"
   * wordmark, which is now artwork inside `public/brand/logo.png` rather than text —
   * see opengraph-image.tsx. Retained, not deleted: this module mirrors globals.css §1
   * for the two consumers that cannot read a CSS custom property, and `line` below has
   * always sat here without one. The first per-route OG variant (§16.6's deferred
   * `products/[slug]/opengraph-image.tsx`) needs it back the moment it sets any text.
   *
   * TODO: if that variant is abandoned, drop this and `accentInk` together.
   */
  ink: '#0F172A',
  /** `--ink-muted`, slate-600. */
  inkMuted: '#475569',
  /**
   * `--accent`, blue-600. **4.94:1 on `--bg` — a HARD FLOOR** per globals.css §1.
   * Reserved for the OG image and the UI; deliberately NOT the manifest's
   * `theme_color` (see manifest.ts).
   */
  accent: '#2563EB',
  /**
   * `--accent-ink`, white. 5.17:1 on `--accent`.
   *
   * It exists because F9 caught its absence: the OG image drew the monogram's strokes
   * with an inline `#FFFFFF` and the lint rule failed the build. The rule was right —
   * a hex inline is a hex inline even when it is only white — and the fix was the
   * missing token, not an exemption.
   *
   * BOTH of the things that sentence describes are now gone (OQ-9, 2026-07-17): the
   * OG card embeds the official lockup instead of redrawing a monogram, and
   * `app/icon.svg` — the provisional mark this value was shared with — was deleted in
   * favour of the generated `app/icon.png`. The token has no consumer today. It is
   * kept on the same terms as `ink` above; see the TODO there.
   *
   * The white the logo plate uses is NOT this. It is `--brand-plate` (globals.css §1),
   * a theme-invariant token — deliberately not `--accent-ink`, which is `#020617` in
   * dark (ADR-018) and would paint the plate near-black on exactly the theme the plate
   * exists to fix.
   */
  accentInk: '#FFFFFF',
  /** `--line`, slate-200. Decorative only. */
  line: '#E2E8F0',
} as const;
