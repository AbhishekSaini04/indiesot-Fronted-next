import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { Analytics } from '@/components/layout/analytics';
import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { SiteHeader } from '@/components/layout/site-header';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { JsonLd } from '@/components/ui/json-ld';
import { SkipLink } from '@/components/ui/skip-link';
import { footer, navigation } from '@/content/navigation';
import { kalam, schibsted } from '@/lib/fonts';
import { buildOrganizationSchema } from '@/lib/json-ld';
import { SITE } from '@/lib/site';
import '@/styles/globals.css';

/**
 * The root layout declares BOTH `title.default` and `title.template`.
 *
 * `template` applies to CHILD segments only; `default` applies to this segment.
 * The home page therefore exports no title at all — `title: 'IndieSoft'` on `/`
 * would render "IndieSoft · IndieSoft". Every other route passes a bare title
 * through `buildMetadata()` and inherits the template.
 *
 * `metadataBase` is required for relative OG image URLs to resolve.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.defaultTitle, template: SITE.titleTemplate },
  description: SITE.description,
  ...(SITE.googleSiteVerification || SITE.bingSiteVerification
    ? {
        verification: {
          ...(SITE.googleSiteVerification ? { google: SITE.googleSiteVerification } : {}),
          ...(SITE.bingSiteVerification
            ? { other: { 'msvalidate.01': SITE.bingSiteVerification } }
            : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
};

/**
 * `suppressHydrationWarning` is required on <html> because next-themes writes the
 * theme class before React hydrates. It suppresses the warning for this element's
 * attributes only — it is not a blanket hydration escape hatch.
 *
 * Font variables are attached here rather than on <body> so that Next preloads the
 * display face consistently on every route.
 *
 * `ThemeProvider` renders no UI and receives `children` already server-rendered, so
 * mounting it here puts nothing else on the client bundle. It is the one sanctioned
 * non-leaf client component (§13.2).
 *
 * THE LANDMARK SET, and it is the whole reason this layout is shaped this way:
 * `<header>` → `<main id="main">` → `<footer>` are the three top-level landmarks,
 * and every route on the site inherits them. Nothing renders outside them except
 * the skip link, which must be first.
 *
 * DO NOT `export const revalidate` FROM THIS FILE. It is a route-segment config, so
 * exporting it here applies ISR to every route on the site (§19.1). The footer's
 * copyright year is the thing that tempts you; it is computed at build instead.
 *
 * ORGANIZATION JSON-LD ON EVERY ROUTE — PART6, §11.1. Pulled forward from Phase 9 in
 * Phase 4, because product schema needs it: `SoftwareApplication.publisher` is an
 * `@id` reference, and with no Organization emitted anywhere it points at an entity
 * nothing defines.
 *
 * Phase 2 deferred this on the grounds that `logo` was required and blocked on OQ-9.
 * That was the type's mistake, not the schema's — schema.org does not require a logo.
 * It is now optional and omitted, along with `sameAs` and `contactPoint`. An
 * incomplete Organization is a degraded rich result; a missing one is no entity at
 * all. See `lib/json-ld.ts`.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={SITE.locale}
      suppressHydrationWarning
      className={`${schibsted.variable} ${kalam.variable}`}
    >
      <body>
        <JsonLd schema={buildOrganizationSchema()} />
        <ThemeProvider>
          {/* First focusable node in the document — 2.4.1 Bypass Blocks. */}
          <SkipLink />

          <SiteHeader>
            <Navbar nav={navigation} />
          </SiteHeader>

          {/*
            `tabIndex={-1}` is the load-bearing half of the skip link and the top-3
            source of "skip link implemented but broken" (A-2). Without it the
            browser moves the viewport to #main but leaves focus on <body>, so the
            next Tab returns to the navbar and the link silently does nothing for
            the only users it exists for.

            The other half — clearing the sticky header — is already handled:
            globals.css §5 gives `[id]:target` a scroll-margin-top of 80px, which is
            exactly the header's height.
          */}
          <main id="main" tabIndex={-1}>
            {children}
          </main>

          {/*
            `legalName` comes from `SITE`, not from `footer` — OQ-5 closed 2026-07-17.
            The registered entity stopped being footer copy the moment the certificate
            portal needed to sign in the same name; `content/navigation.ts` cannot
            reach `SITE` (F3), so config arrives here as a prop. See types/navigation.ts.
          */}
          <Footer
            columns={footer.columns}
            social={footer.social}
            legalName={SITE.legalName}
            foundedYear={SITE.foundedYear}
            email={SITE.email}
            hrEmail={SITE.hrEmail}
            phone={SITE.phone}
          />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
