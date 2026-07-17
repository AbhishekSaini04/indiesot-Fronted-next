/**
 * THE BRAND RASTERS — paths and intrinsic dimensions, one place.
 *
 * OQ-9 IS ANSWERED (owner-supplied 2026-07-17). `public/favicon.png` is the master;
 * every file named below is DERIVED from it by `scripts/generate-brand-assets.mjs`
 * and committed. Read that script before changing anything here — the numbers are its
 * output, not decisions taken in this file.
 *
 * ═══ WHY DIMENSIONS ARE LITERALS AND WHY THAT IS SAFE ══════════════════════════
 *
 * `next/image` needs `width`/`height` to reserve the box before the bytes land — that
 * is the entire CLS guarantee (PART7). A static `import` of the PNG would supply them
 * automatically and is the usual Next answer, but it emits the asset to
 * `/_next/static/media/…`, and three of this project's consumers cannot use a bundled
 * URL: `manifest.ts` (a JSON document), `json-ld.ts` (`Organization.logo`, fetched by
 * Google) and `opengraph-image.tsx` (read off disk at build). Splitting the mark
 * across two locations to satisfy both is how the navbar and the OG card end up
 * showing different logos.
 *
 * So: one copy, in `public/`, with the dimensions restated here — and the restatement
 * is CHECKED, not trusted. `npm run brand:verify` asserts every path below exists and
 * that each declared size matches the real file. Drift fails a command instead of
 * silently shipping a squashed logo.
 *
 * ═══ THE LOCKUP IS A LIGHT-MODE ASSET ══════════════════════════════════════════
 *
 * Measured on the master, not assumed: the mark's navy (#103090) and near-black
 * (#101010) score 1.50:1 and 1.12:1 against the dark theme's `--bg` — both far under
 * the 3:1 that WCAG 1.4.11 asks of a meaningful graphic. PART3 forbids recolouring it
 * ("Never distort, stretch, rotate, add shadows, or change colors"), so dark mode
 * composites it on `--brand-plate` (globals.css §1) rather than inventing a variant.
 * `logo.tsx` owns that; it is a CSS toggle, so nothing hydrates and nothing can
 * mismatch.
 *
 * TODO(owner): PART3 documents five logo variants. One arrived. A true dark-mode
 * mark would let `logo.tsx` drop the plate entirely — that is the only reason to want
 * it, and the plate is a correct answer until then, not a placeholder.
 */
export const BRAND = {
  /**
   * The full horizontal lockup — monogram, rule, cloud and wordmark. 443×191 after
   * trimming the master's canvas, which was 57% empty white: the artwork occupies
   * 42.7% of the source's height, so shipping the untrimmed square would render the
   * mark at under half the height its box reserves.
   *
   * The white field is lifted to alpha (see the generator's `unmatteWhite`), because
   * the page is `--bg` #F8FAFC and the master's field is #FFFFFF — close enough to
   * look like a bug and far enough to be visible as a pale rectangle behind the mark.
   */
  logo: {
    src: '/brand/logo.png',
    width: 443,
    height: 191,
  },

  /**
   * The icon-only variant: everything left of the lockup's divider rule (x=100..106
   * in the master), trimmed to 64×174.
   *
   * It exists because the LOCKUP CANNOT BE A FAVICON. At the 16px a browser tab
   * actually renders, the full 2.3:1 lockup is ~16×7px and the wordmark is a smudge.
   * PART3 names an "Icon only" variant for exactly this; this is a crop of the mark
   * the owner supplied, not a redraw. Owner-approved 2026-07-17.
   */
  monogram: {
    src: '/brand/monogram.png',
    width: 64,
    height: 174,
  },

  /**
   * PWA launcher icons — `manifest.ts` only, which is why these carry a `sizes`
   * string rather than a width/height pair.
   *
   * `maskable` is a SEPARATE FILE and must stay one. Android crops a maskable icon to
   * a circle of 80% diameter, so its mark is composited at 56.6% (the square inscribed
   * in that circle) while `any` sits at 80%. Declaring one file as both purposes is
   * the standard way to ship an icon that looks correct in the manifest and arrives
   * decapitated on a home screen.
   */
  pwa: {
    any192: { src: '/brand/icon-192.png', sizes: '192x192' },
    any512: { src: '/brand/icon-512.png', sizes: '512x512' },
    maskable512: { src: '/brand/icon-maskable-512.png', sizes: '512x512' },
  },
} as const;
