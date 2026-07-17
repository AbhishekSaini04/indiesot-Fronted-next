import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { BRAND } from '@/constants/brand';
import { OG_TOKENS } from '@/constants/og-tokens';
import { SITE } from '@/lib/site';

/** PART6, verbatim: "One branded image (1200 × 630)." */
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = SITE.defaultTitle;

/**
 * PART6 §Open Graph: "One branded image (1200 × 630). Built with Next.js
 * ImageResponse. Use: IndieSoft logo / Product name (when applicable) / Accent color
 * / Clean background. **No screenshots.**" §16.6.
 *
 * The root default, inherited by every route that does not define its own. Next
 * auto-links it as `og:image` AND `twitter:image`, and derives `og:image:width`,
 * `og:image:height`, `og:image:type` (from `contentType`) and `og:image:alt` (from
 * `alt`) from the exports above — so `buildMetadata()` must never name it. That is
 * the mechanism that keeps one card, declared once, on every route.
 *
 * ═══ THIS STAYS 1200×630. THE LOGO GOES *IN* IT. ═══════════════════════════════
 *
 * The obvious request when a logo file arrives is "use it as og:image". Doing that
 * would ship the master — a 450×450 square — into a slot every consumer treats as
 * 1.91:1: Facebook and LinkedIn letterbox or centre-crop it, X renders a pillarboxed
 * `summary_large_image`, and WhatsApp and Discord fall back to a thumbnail. A logo is
 * not a social card. A social card CONTAINS a logo, at the aspect ratio the platforms
 * actually specify, which is what this file has always been.
 *
 * ═══ THE MARK IS NOW THE REAL ONE — OQ-9 CLOSED (2026-07-17) ═══════════════════
 *
 * This previously redrew a provisional monogram in flex primitives, with the note:
 * "Satori can rasterise an <img> from a data URI, but re-encoding the same four rects
 * as base64 makes the mark unreadable and unmaintainable in the one file where it
 * must stay in step with the favicon."
 *
 * That reasoning was about hand-maintaining base64 for a mark we drew. The base64 is
 * now DERIVED at build from `public/brand/logo.png` — the same file the navbar renders
 * — so the card and the favicon stay in step by construction rather than by vigilance,
 * and the objection is answered rather than overridden.
 *
 * A SIDE EFFECT WORTH NAMING: the wordmark is no longer set in the wrong typeface.
 * The note below is about the TAGLINE only now, because "IndieSoft" is artwork here,
 * in the real brand lettering, not text rendered in Satori's fallback face.
 *
 * ═══ SATORI IS NOT A BROWSER — THE FOUR RULES THAT BITE ════════════════════════
 *
 * `ImageResponse` renders through Satori, which implements a CSS **subset**:
 *
 * 1. **Flexbox only. Every container needs an explicit `display: 'flex'`** — there
 *    is no block layout, and a div without it throws rather than degrading.
 * 2. **No CSS custom properties and no Tailwind.** `var(--accent)` and `className`
 *    are both unreachable, which is why the hexes come from `constants/og-tokens.ts`
 *    — the indirection that honours PART10's "never use raw hex inside components"
 *    rather than violating it inline.
 * 3. **No `next/font`.** It exposes class names and CSS variables; Satori needs raw
 *    font bytes via `fonts: [...]`. See below.
 * 4. Style objects only — no stylesheet, no cascade.
 *
 * ═══ THE TAGLINE'S FONT IS THE DEFAULT, NOT SPACE GROTESK — A KNOWN GAP ════════
 *
 * §16.6 specifies Space Grotesk 700 loaded from `src/assets/fonts/` as a **`.ttf`**
 * (Satori supports ttf/otf/woff and **not woff2**, which is the format `next/font`
 * prefers — so the face would be loaded twice, by two mechanisms, unavoidably).
 *
 * **No font file is committed anywhere in this repository** and none can be
 * fabricated: a typeface is a licensed binary asset, not something to generate. The
 * tagline therefore renders in `ImageResponse`'s built-in face. Recorded in
 * PROGRESS.md rather than hidden here.
 *
 * Do NOT "fix" it by fetching the font at build time from a CDN: the build would then
 * depend on a third-party host being up, and PART9's dependency policy exists to stop
 * exactly that.
 */

/**
 * Read at MODULE SCOPE — once, at build, in the Node runtime this route already uses.
 *
 * `readFileSync` is deliberate over an `import`: a static image import hands back a
 * `StaticImageData` URL for the browser, and Satori needs the BYTES. There is no
 * runtime cost to pay here — the route is statically generated, so this runs at build
 * and never on a request.
 *
 * It THROWS if the file is missing, and that is the design. The alternative — a
 * try/catch falling back to a card with no logo — would ship an unbranded OG image to
 * every share on the internet and never fail a build. Loud beats silent; the same
 * ruling `lib/site.ts` makes about an unset domain.
 *
 * Do NOT add `export const runtime = 'edge'` to this file. The Edge runtime has no
 * `node:fs`, and this line is why.
 */
const logoDataUri = `data:image/png;base64,${readFileSync(
  join(process.cwd(), 'public', 'brand', 'logo.png'),
).toString('base64')}`;

/**
 * The rendered width is chosen; the height is DERIVED from the asset's true aspect.
 * PART3: "Never distort, stretch, rotate". Hardcoding both is how a re-exported master
 * silently becomes a squashed logo on every social card the site has ever shared.
 */
const LOGO_WIDTH = 460;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * BRAND.logo.height) / BRAND.logo.width);

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: OG_TOKENS.bg,
        padding: 96,
      }}
    >
      {/*
          The official lockup, inlined from `public/brand/logo.png`. It already
          contains the wordmark, so there is no "IndieSoft" text beside it — that
          would set the company's name twice, once as artwork and once in the wrong
          face. The card's field is OG_TOKENS.bg (#F8FAFC) and the mark is
          transparent, so it composites exactly as it does on the page.

          `alt=""` — the card's own `alt` export carries the accessible name; this
          <img> is a rasterisation step, not a document node anyone reads.
        */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoDataUri} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" />

      {/* PART6's "Accent color" slot. One rule, not a decorative flourish. */}
      <div
        style={{
          display: 'flex',
          width: 120,
          height: 8,
          borderRadius: 4,
          background: OG_TOKENS.accent,
          marginTop: 48,
        }}
      />

      <div
        style={{
          display: 'flex',
          marginTop: 40,
          fontSize: 40,
          color: OG_TOKENS.inkMuted,
          maxWidth: 900,
        }}
      >
        {SITE.tagline}
      </div>
    </div>,
    size,
  );
}
