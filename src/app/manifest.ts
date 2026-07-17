import type { MetadataRoute } from 'next';

import { BRAND } from '@/constants/brand';
import { OG_TOKENS } from '@/constants/og-tokens';
import { about } from '@/content/about';
import { SITE } from '@/lib/site';

/**
 * PART6 §Manifest; §16.7. Served at `/manifest.webmanifest` and auto-linked by Next
 * — no `<link rel="manifest">` goes in the layout.
 *
 * PART6 §PWA: "**Installable only. Offline support intentionally deferred.**"
 * IMPLEMENTATION_ORDER Phase 9: "**No service worker.**" Both are honoured, and the
 * folklore that says installability requires one is stale: Chromium **removed** the
 * service-worker-with-a-fetch-handler install requirement in Chrome 108 (Android) /
 * 112 (desktop). Manifest + icons + HTTPS is the bar. §16.7 is explicit that this is
 * **not** an erratum and must not be escalated as one.
 *
 * The nuance, because it is the grain of truth the folklore grew from: manual
 * installation and *automatic* prompting are different bars. Chromium's
 * `beforeinstallprompt` heuristic still weighs a fetch handler, so this site is
 * **installable but may never be auto-prompted**. That is precisely the trade PART6
 * makes — nothing is broken; an acquisition nicety is left on the table until v2.
 *
 * ═══ `theme_color` IS THE BACKGROUND, NOT THE ACCENT — AND THAT IS DELIBERATE ══
 *
 * `viewport.themeColor` (app/layout.tsx) and this field feed the **same browser
 * surface**: Chrome on Android reads the meta tag when present and the manifest
 * otherwise. Setting one to the accent and the other to the background tints the
 * address bar **differently between first paint and installed-PWA launch** — a
 * flicker nobody can reproduce from the code because the two values live in
 * different files. They are both `#F8FAFC`, from one source. `lib/site.ts` says the
 * same thing on `SITE.themeColor`; if you change one, change both.
 *
 * Reserve the accent for the OG image and the UI.
 *
 * ═══ THE `icons` ARRAY LANDED — OQ-9 CLOSED (owner-supplied 2026-07-17) ════════
 *
 * This block previously explained, at length, why there was no `icons` array: no logo
 * asset existed, and the choice was "omit the array, or point it at three 404s". That
 * reasoning is now spent, and §16.9's raster path — a `sharp` devDependency and a
 * one-off script — is taken: `scripts/generate-brand-assets.mjs` derives every icon
 * below from `public/favicon.png`, the owner's master. The old note is in git.
 *
 * The paths are §16.7's three files under `/brand/` rather than `/icons/`, because
 * `constants/brand.ts` owns every raster the site ships and one directory per asset
 * class beats one per document that mentions them.
 *
 * ═══ `maskable` IS A SEPARATE FILE, AND THAT IS THE WHOLE POINT ════════════════
 *
 * The seductive shortcut is `purpose: 'any maskable'` on one 512, and it is wrong in
 * a way that only shows up on a phone. Android crops a maskable icon to a circle of
 * **80% diameter**, so the mark may only occupy the square inscribed in that circle —
 * 56.6% of the edge. `icon-512` composites the monogram at 80% (correct for `any`,
 * cropped for `maskable`); `icon-maskable-512` composites it at 56.6% on a full-bleed
 * field. One file cannot be both, and the failure is silent: the manifest parses,
 * Lighthouse passes, and the installed app wears a decapitated logo.
 *
 * `npm run brand:verify` asserts the safe-zone geometry rather than trusting this
 * paragraph — it measures the mark's ink bounding box against the 80% circle.
 *
 * NOT LISTED HERE, deliberately: the apple-touch icon. It is `app/apple-icon.png`, a
 * Next file convention that emits its own `<link rel="apple-touch-icon">`; iOS has
 * never read the manifest for it. Listing it here too would be a second declaration
 * of the same asset that no client reads.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: SITE.defaultTitle,
    short_name: SITE.name,
    // CONTENT_DATABASE §Mission, verbatim (§14.3.1) — sourced, not written. §16.7
    // inlines the literal; it is READ FROM `content/about.ts` instead, because that
    // module already owns the mission and `/about` renders it. Two copies of one
    // sentence is how the install prompt and the About page drift apart.
    description: about.mission,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: OG_TOKENS.bg,
    theme_color: OG_TOKENS.bg,
    icons: [
      // 192 is Chromium's installability floor; 512 is what the install prompt and the
      // standalone splash screen scale from. Both carry the monogram, not the lockup:
      // a launcher renders these at ~48-64px, where a 2.3:1 wordmark is a smear.
      {
        src: BRAND.pwa.any192.src,
        sizes: BRAND.pwa.any192.sizes,
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: BRAND.pwa.any512.src,
        sizes: BRAND.pwa.any512.sizes,
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: BRAND.pwa.maskable512.src,
        sizes: BRAND.pwa.maskable512.sizes,
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
