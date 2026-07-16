import type { MetadataRoute } from 'next';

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
 * ═══ NO `icons` ARRAY — OQ-9, AND IT IS THE `Organization.logo` DECISION AGAIN ══
 *
 * PART6 requires `icons`, maskable icons and an apple-touch icon. **No logo asset
 * exists in any form** (OQ-9) — the navbar renders a text wordmark. §16.7's code
 * block references `/icons/icon-192.png`, `/icons/icon-512.png` and
 * `/icons/icon-maskable-512.png`; there is no `public/` directory and those three
 * files do not exist.
 *
 * The choice was: **omit the array, or point it at three 404s.** An install prompt
 * with no icon is degraded — the browser falls back to a screenshot or the favicon.
 * An install prompt whose icons 404 is **broken**, and it fails silently: the
 * manifest parses, Lighthouse's installability audit fails with a message nobody
 * reads, and the icon is simply missing on the installed app. Same shape as
 * `Organization.logo` and `sameAs` in `lib/json-ld.ts`: **omitted rather than
 * invented, never emitted pointing at nothing.**
 *
 * `app/icon.svg` still ships, so the browser tab and the install fallback both have a
 * mark. §16.9's raster path — a `sharp` devDependency and a one-off script that
 * generates the three PNGs from that SVG — is deliberately not taken yet: the SVG is
 * a **provisional** mark, and generating branded rasters from a placeholder is how a
 * placeholder becomes the brand. It lands with the real assets, in one commit.
 *
 * TODO(owner) — OQ-9: supply the official mark (SVG), then generate
 * `icon-192` / `icon-512` / `icon-maskable-512` and add the array. The maskable one
 * must sit inside the 80%-diameter safe circle on a solid field or Android crops it.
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
  };
}
