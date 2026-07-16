/**
 * Shape of the single site-configuration object in `src/lib/site.ts`.
 *
 * PART2: "Site config only in lib/site.ts."
 * PART6: "Canonical URLs generated from SITE.url only. Never hardcode domains."
 */
export interface SiteConfig {
  readonly name: string;
  readonly tagline: string;
  /** PART6, verbatim: "%s · IndieSoft". Applied to child segments only. */
  readonly titleTemplate: string;
  /** PART6 fallback, verbatim. Used by the home page, which exports no title. */
  readonly defaultTitle: string;
  /** Default meta description. */
  readonly description: string;
  /** Canonical origin. Resolved from NEXT_PUBLIC_SITE_URL; never hardcoded. */
  readonly url: string;
  readonly locale: string;
  /**
   * The year IndieSoft was founded, or `0` when not yet configured.
   *
   * `0` is never rendered: the footer falls back to `© {buildYear}` — the
   * publication year alone, which is true without this value — and widens to
   * `© {foundedYear}–{buildYear}` once it is set. TODO(owner), see OQ-5.
   */
  readonly foundedYear: number;
  /** Route of the generated Open Graph image (Next.js ImageResponse). */
  readonly ogImage: string;
  /** Must equal `viewport.themeColor` (light) and `manifest.theme_color`. */
  readonly themeColor: string;
  readonly backgroundColor: string;
  /** [OWNER INPUT REQUIRED] — no handles appear in any specification document. */
  readonly social: Readonly<Record<string, string>>;
}
