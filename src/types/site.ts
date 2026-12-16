/**
 * Shape of the single site-configuration object in `src/lib/site.ts`.
 *
 * PART2: "Site config only in lib/site.ts."
 * PART6: "Canonical URLs generated from SITE.url only. Never hardcode domains."
 */
export interface SiteConfig {
  readonly name: string;
  /**
   * The registered legal entity — distinct from `name`, which is the brand.
   *
   * OQ-5's remaining half, answered 2026-07-17. Required, not optional: it has two
   * consumers that sign things in the company's name (the footer's copyright notice
   * and the certificate portal's issuer card), and an optional legal name is one that
   * silently falls back to the brand on whichever surface forgot it.
   */
  readonly legalName: string;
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
   * The official contact email (OQ-5, supplied 2026-07-16). The single source of
   * truth — the contact page, the footer and `Organization.contactPoint` all read it
   * from here rather than restating the literal. `content/*` cannot import `lib/`
   * (lint rule F3), so contact values live in config, not content, and reach the
   * copy layer through the page/layout.
   */
  readonly email: string;
  /** HR and hiring email, e.g. `hr@indiesoft.in`. */
  readonly hrEmail: string;
  /**
   * The official contact phone in DISPLAY form, e.g. `+91 9350069551` (OQ-5). The
   * `tel:` href is derived by stripping spaces at the call site, so one value serves
   * both the visible number and the link.
   */
  readonly phone: string;
  readonly whatsapp: string;
  readonly city: string;
  readonly address: string;
  readonly postal: {
    readonly locality: string;
    readonly region: string;
    readonly postalCode: string;
    readonly country: string;
  };
  readonly areaServed: readonly string[];
  readonly googleSiteVerification: string;
  readonly bingSiteVerification: string;
  readonly availability: string;
  readonly formspreeEndpoint: string;
  readonly web3formsKey: string;
  readonly web3formsEndpoint: string;
  readonly whatsappBase: string;
  readonly gaId: string;
  readonly gaScriptBase: string;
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
