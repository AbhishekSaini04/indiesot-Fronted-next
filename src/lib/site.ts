import type { SiteConfig } from '@/types/site';

/**
 * THE HARD RULE THIS FILE ESTABLISHES: `src/lib/site.ts` is the only module in the
 * codebase permitted to read `process.env`. That is the concrete, enforceable
 * meaning of PART8's "Keep environment variables centralized."
 *
 * WHY A REAL PRODUCTION BUILD THROWS rather than falling back to a default domain:
 * a silent fallback ships `http://localhost:3000` canonicals, OG URLs and sitemap
 * entries to Google. That is an SEO incident no test catches — every unit test
 * passes, every page renders, Lighthouse is green, and the damage surfaces weeks
 * later in Search Console. A *guessed* domain is worse: silently wrong rather than
 * obviously wrong, so nothing ever surfaces it. Failing `next build` is loud,
 * immediate and one line to fix.
 *
 * THE SAFETY VALVE — resolution order, first match wins:
 *   1. NEXT_PUBLIC_SITE_URL — the explicit, authoritative origin. Always validated.
 *      On a correctly-configured deploy this is the only branch that runs.
 *   2. Vercel NON-production builds (VERCEL_ENV of 'preview' or 'development') with
 *      no explicit origin derive it from the deployment's own VERCEL_URL. A preview
 *      that canonicalises to its OWN url is self-consistent and harmless — previews
 *      are noindex and never compete with production in Search. This is what lets a
 *      branch/PR deploy build green without anyone hand-setting the domain.
 *   3. Local (`NODE_ENV !== 'production'`) falls back to localhost so a clean clone
 *      runs `npm run dev`.
 *   4. Everything else — a REAL production deployment (VERCEL_ENV === 'production',
 *      or a bare `next build`) with no explicit origin — still throws. The core
 *      guarantee survives untouched: production can never ship a guessed canonical.
 *
 * The VERCEL_* fallbacks are server-only (not NEXT_PUBLIC_, so not inlined into
 * client bundles). That is safe because `SITE` is imported exclusively by Server
 * Components and server-only modules — `resolveSiteUrl()` never runs in the browser.
 * If SITE is ever imported by a `'use client'` module, revisit this: the fallback
 * would read `undefined` client-side. (`NEXT_PUBLIC_SITE_URL`, tier 1, is inlined
 * and stays correct client-side — only the VERCEL_URL fallback is server-bound.)
 */
function resolveSiteUrl(): string {
  // Full static member expression — required for Next.js build-time inlining of NEXT_PUBLIC_*.
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return validateExplicitOrigin(explicit);
  }

  // Vercel injects VERCEL_ENV / VERCEL_URL at build time (System Environment
  // Variables, enabled by default). VERCEL_URL is the deployment host with no
  // protocol, e.g. `indiesoft-git-master-team.vercel.app`; Vercel serves it https.
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv && vercelEnv !== 'production') {
    const vercelHost = process.env.VERCEL_URL?.trim();
    if (vercelHost) {
      return new URL(`https://${vercelHost}`).origin;
    }
  }

  if (process.env.NODE_ENV !== 'production') {
    return 'http://localhost:3000'; // development only — never a production domain
  }

  throw new Error(
    'NEXT_PUBLIC_SITE_URL is required for a production deployment. ' +
      'Canonical URLs, the sitemap, Open Graph tags and JSON-LD are all derived from it. ' +
      'Vercel Preview builds fall back to VERCEL_URL automatically; only Production requires it. ' +
      'See .env.example.',
  );
}

/**
 * Validates and normalises an explicitly-configured origin. `.origin` strips any
 * trailing slash, path, query and hash -> canonical-safe by construction. NOTE: if
 * the site is ever served from a subpath, this and absoluteUrl() must be revisited
 * together — .origin would silently drop it.
 */
function validateExplicitOrigin(raw: string): string {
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

  return parsed.origin;
}

/**
 * `satisfies`, not `as SiteConfig`. PART8: "Avoid type assertions." `satisfies` is a
 * check, not an assertion: it validates the literal against SiteConfig while
 * preserving the narrow literal types `as const` provides.
 */
export const SITE = {
  name: 'IndieSoft',
  /**
   * THE REGISTERED LEGAL ENTITY — OQ-5's remaining half, ANSWERED by the owner
   * 2026-07-17 when they specified the certificate portal's issuer.
   *
   * `name` is the brand ("IndieSoft"); this is the company that signs things. They
   * are different strings and the difference is legal, not stylistic — a certificate
   * and a copyright notice are both issued by the ENTITY, not by the brand.
   *
   * It lives here, once, because it now has two consumers that must never disagree:
   * the footer's copyright notice and the certificate portal's issuer card. Two
   * literals would have put "IndieSoft" in the footer and "IndieSoft Private Limited"
   * on the verification page of the same site — the drift `content/navigation.ts`
   * carried a TODO about, now closed by deleting `footer.copyrightHolder` rather than
   * by updating it in two places.
   *
   * NOTE the official certificate artwork prints "Indiesoft Private Limited" (lower-s).
   * This is the owner's spelling from the brief and it matches `name`'s capitalisation.
   * If the registered entity really is the lower-s form, this string is what changes —
   * not the artwork, and not this comment.
   */
  legalName: 'IndieSoft',
  tagline: 'Software development company in Sonipat, Haryana',
  titleTemplate: '%s · IndieSoft',
  defaultTitle: 'IndieSoft · Software Development Company in Sonipat, Haryana',
  description:
    'IndieSoft is a software development company in Sonipat, Haryana: websites, mobile apps, ERP, UI/UX design and AI videos for businesses across India. Written quote first, you own the code.',
  url: resolveSiteUrl(),
  locale: 'en',
  /**
   * OFFICIAL CONTACT — OQ-5, supplied by the owner 2026-07-16. This is the single
   * source of truth: the contact page (`mailto:`), the footer, and the Organization
   * JSON-LD `contactPoint` all read `SITE.email` / `SITE.phone` rather than repeating
   * the literal. `phone` is the display form; `tel:` strips the spaces at each link.
   */
  email: 'contact@indiesoft.in',
  hrEmail: 'hr@indiesoft.in',
  phone: '+91 93500 69551',
  /**
   * FREELANCE CONTACT — owner fills these in. Empty string = not shown anywhere.
   * whatsapp: digits with country code, e.g. '919812345678'.
   * city: shown under the founder's name, e.g. 'Sonipat, Haryana'.
   * availability: one line, e.g. 'Taking new projects from December'.
   */
  whatsapp: '919350069551',
  city: 'Sonipat, Haryana',
  /** Full postal line for the contact and legal pages. */
  address: 'Sonipat, Haryana 131027',
  postal: { locality: 'Sonipat', region: 'Haryana', postalCode: '131027', country: 'IN' },
  /** Where we take work. Feeds LocalBusiness/Service `areaServed`. */
  areaServed: ['Sonipat', 'Sirsa', 'Panipat', 'Delhi NCR', 'Haryana', 'India'],
  /** Google Search Console HTML-tag verification code (the `content` value only). */
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ?? '',
  /** Bing Webmaster Tools verification code (`msvalidate.01` meta content value). */
  bingSiteVerification: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() ?? '',
  availability: '',
  /** Formspree endpoint for contact form submissions (public form action URL). */
  formspreeEndpoint:
    process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || 'https://formspree.io/f/mnpvzoky',
  /** Public by design (web3forms.com keys are meant for the browser). Empty -> fallback. */
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ?? '',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  whatsappBase: 'https://wa.me/',
  /** Google Analytics 4 measurement ID, e.g. 'G-XXXXXXX'. Empty = no analytics loads. */
  gaId: process.env.NEXT_PUBLIC_GA_ID?.trim() ?? '',
  gaScriptBase: 'https://www.googletagmanager.com/gtag/js?id=',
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
  foundedYear: 2022,
  ogImage: '/opengraph-image',
  /**
   * The light background, NOT the accent. `viewport.themeColor` and
   * `manifest.theme_color` feed the same browser surface; setting one to the accent
   * and the other to the background tints the address bar differently between first
   * paint and installed-PWA launch.
   */
  themeColor: '#FFFFFF',
  backgroundColor: '#FFFFFF',
  /** Official IndieSoft brand and founder profiles. Feeds Organization.sameAs. */
  social: {
    companyLinkedin: 'https://www.linkedin.com/company/indiesoft-in',
    instagram: 'https://www.instagram.com/indiesoft.in/',
    youtube: 'https://www.youtube.com/@IndieSoft',
    threads: 'https://www.threads.com/@indiesoft.in',
    linkedin: 'https://www.linkedin.com/in/abhisheksaini04/',
    github: 'https://github.com/AbhishekSaini04',
  },
} as const satisfies SiteConfig;
