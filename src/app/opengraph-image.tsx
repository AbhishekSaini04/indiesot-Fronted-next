import { ImageResponse } from 'next/og';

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
 * auto-links it as `og:image` and `twitter:image` — `buildMetadata()` does not need
 * to name it, and `metadataBase` in the root layout is what makes the URL absolute.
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
 * ═══ THE FONT IS THE DEFAULT, NOT SPACE GROTESK, AND THAT IS A KNOWN GAP ═══════
 *
 * §16.6 specifies Space Grotesk 700 loaded from `src/assets/fonts/` as a **`.ttf`**
 * (Satori supports ttf/otf/woff and **not woff2**, which is the format `next/font`
 * prefers — so the face would be loaded twice, by two mechanisms, unavoidably).
 *
 * **No font file is committed anywhere in this repository** and none can be
 * fabricated: a typeface is a licensed binary asset, not something to generate. So
 * this renders in `ImageResponse`'s built-in face. The layout, the tokens, the
 * proportions and the 1200×630 are all correct; the wordmark is set in the wrong
 * family until someone commits `src/assets/fonts/SpaceGrotesk-Bold.ttf` and adds the
 * `fonts: [...]` option. **That is a visible deviation from PART3's display face and
 * it is recorded in PROGRESS.md rather than hidden here.**
 *
 * Do NOT "fix" it by fetching the font at build time from a CDN: the build would then
 * depend on a third-party host being up, and PART9's dependency policy exists to stop
 * exactly that.
 *
 * ═══ WHAT IS DELIBERATELY NOT HERE ═════════════════════════════════════════════
 *
 * - **No dashboard mockup.** PART6's "No screenshots" rules out embedding the
 *   code-built previews as much as it rules out real ones.
 * - **No per-route variants yet.** §16.6 reads "one branded image" as one branded
 *   TEMPLATE and adds `products/[slug]/opengraph-image.tsx` for the "Product name
 *   (when applicable)" slot, with blog/careers variants as a proposed extension.
 *   Deferred: three of the four routes that would carry one render zero pages or
 *   TODO(owner) content, and a variant is worth building when the face is right.
 */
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
      {/* The monogram from `app/icon.svg`, redrawn in flex primitives. Satori can
            rasterise an <img> from a data URI, but re-encoding the same four rects as
            base64 makes the mark unreadable and unmaintainable in the one file where
            it must stay in step with the favicon. PROVISIONAL — see icon.svg. */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div
          style={{
            display: 'flex',
            width: 88,
            height: 88,
            borderRadius: 20,
            background: OG_TOKENS.accent,
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', width: 40, height: 9, background: OG_TOKENS.accentInk }} />
          <div style={{ display: 'flex', width: 9, height: 26, background: OG_TOKENS.accentInk }} />
          <div style={{ display: 'flex', width: 40, height: 9, background: OG_TOKENS.accentInk }} />
        </div>

        <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, color: OG_TOKENS.ink }}>
          {SITE.name}
        </div>
      </div>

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
