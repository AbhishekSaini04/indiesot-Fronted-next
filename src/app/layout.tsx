import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { ThemeProvider } from '@/components/layout/theme-provider';
import { inter, spaceGrotesk } from '@/lib/fonts';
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
 * `ThemeProvider` was pulled forward from Phase 2 in Phase 1 — see the file's own
 * header and PROGRESS.md. It renders no UI and receives `children` already
 * server-rendered, so mounting it here puts nothing else on the client bundle.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={SITE.locale}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
