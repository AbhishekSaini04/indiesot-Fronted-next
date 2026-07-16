import type { SiteConfig } from '@/types/site';

/**
 * THE HARD RULE THIS FILE ESTABLISHES: `src/lib/site.ts` is the only module in the
 * codebase permitted to read `process.env`. That is the concrete, enforceable
 * meaning of PART8's "Keep environment variables centralized."
 *
 * Why this throws at module scope in production rather than falling back to a
 * default domain: a silent fallback ships `http://localhost:3000` canonicals, OG
 * URLs and sitemap entries to Google. That is an SEO incident no test catches —
 * every unit test passes, every page renders, Lighthouse is green, and the damage
 * surfaces weeks later in Search Console. A *guessed* domain is worse: silently
 * wrong rather than obviously wrong, so nothing ever surfaces it. Failing
 * `next build` is loud, immediate and one line to fix.
 *
 * The localhost fallback is scoped strictly to non-production so `npm run dev`
 * works on a clean clone.
 */
function resolveSiteUrl(): string {
  // Full static member expression — required for Next.js build-time inlining of NEXT_PUBLIC_*.
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!raw) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'NEXT_PUBLIC_SITE_URL is required in production. ' +
          'Canonical URLs, the sitemap, Open Graph tags and JSON-LD are all derived from it. ' +
          'See .env.example.',
      );
    }
    return 'http://localhost:3000'; // development only — never a production domain
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid absolute URL: "${raw}"`);
  }

  if (parsed.protocol !== 'https:' && parsed.hostname !== 'localhost') {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must use https:// outside local development (got "${raw}").`,
    );
  }

  // .origin strips any trailing slash, path, query and hash -> canonical-safe by
  // construction. NOTE: if the site is ever served from a subpath, this and
  // absoluteUrl() must be revisited together — .origin would silently drop it.
  return parsed.origin;
}

/**
 * `satisfies`, not `as SiteConfig`. PART8: "Avoid type assertions." `satisfies` is a
 * check, not an assertion: it validates the literal against SiteConfig while
 * preserving the narrow literal types `as const` provides.
 */
export const SITE = {
  name: 'IndieSoft',
  tagline: 'Crafting Digital Excellence',
  titleTemplate: '%s · IndieSoft',
  defaultTitle: 'IndieSoft · Crafting Digital Excellence',
  description:
    'IndieSoft designs and develops software products and custom engineering solutions built for performance, maintainability and long-term reliability.',
  url: resolveSiteUrl(),
  locale: 'en',
  /**
   * OFFICIAL CONTACT — OQ-5, supplied by the owner 2026-07-16. This is the single
   * source of truth: the contact page (`mailto:`), the footer, and the Organization
   * JSON-LD `contactPoint` all read `SITE.email` / `SITE.phone` rather than repeating
   * the literal. `phone` is the display form; `tel:` strips the spaces at each link.
   */
  email: 'work.indiesoft@gmail.com',
  phone: '+91 9350069551',
  /**
   * 0 = NOT YET CONFIGURED. It is never rendered.
   *
   * TODO(owner): set the year IndieSoft was founded. Until then the footer prints
   * `© {buildYear} {legalName}` — the publication year alone, which is true without
   * this value. Setting it widens the notice to `© {founded}–{buildYear}`
   * automatically; no code changes. See PROGRESS.md (OQ-5).
   *
   * An earlier design rendered this 0 on purpose, so that `© 0–2026` would be
   * visibly wrong and could not ship unnoticed. Owner ruling, and it is right: **do
   * not intentionally render invalid values.** The sentinel was answering the wrong
   * question — the choice was never "invalid or a guess", because the single-year
   * notice is neither. `footer.tsx` owns the fallback.
   */
  foundedYear: 0,
  ogImage: '/opengraph-image',
  /**
   * The light background, NOT the accent. `viewport.themeColor` and
   * `manifest.theme_color` feed the same browser surface; setting one to the accent
   * and the other to the background tints the address bar differently between first
   * paint and installed-PWA launch.
   */
  themeColor: '#F8FAFC',
  backgroundColor: '#F8FAFC',
  /** [OWNER INPUT REQUIRED] — no social handles appear in any document. */
  social: {},
} as const satisfies SiteConfig;
