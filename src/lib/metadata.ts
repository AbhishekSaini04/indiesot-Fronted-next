import type { Metadata } from 'next';

import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';
import type { BuildMetadataInput } from '@/types/page-metadata';

/**
 * PART6 assigns this helper seven responsibilities: title template, description,
 * canonical URL, Open Graph, Twitter Card, minimal keywords, robots directives —
 * and adds "Do not duplicate metadata manually."
 *
 * This ships in Phase 0 and is applied per-route as each page lands. Phase 9 is
 * the site-wide artifacts (sitemap, robots, manifest, OG image) plus an audit
 * sweep; it is NOT "the phase where SEO starts". Retrofitting metadata onto
 * fourteen routes means editing every route file twice.
 */
export function buildMetadata(input: BuildMetadataInput): Metadata {
  const {
    title,
    description,
    path,
    image,
    keywords,
    index = true,
    type = 'website',
    article,
  } = input;

  const canonical = absoluteUrl(path);
  const socialTitle = title ? `${title} · ${SITE.name}` : SITE.defaultTitle;

  return {
    // The home page passes no `title` and inherits the root layout's `default`.
    // Every other route passes one and inherits the `%s · IndieSoft` template.
    // `title: 'IndieSoft'` on `/` would render "IndieSoft · IndieSoft".
    ...(title ? { title } : {}),
    description,
    ...(keywords?.length ? { keywords: [...keywords] } : {}),
    alternates: { canonical },
    openGraph: {
      type,
      siteName: SITE.name,
      // Open Graph has no template mechanism — the suffix is applied explicitly.
      title: socialTitle,
      description,
      url: canonical,
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
      ...(type === 'article' && article
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime,
            authors: article.authors ? [...article.authors] : undefined,
            section: article.section,
            tags: article.tags ? [...article.tags] : undefined,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      ...(image ? { images: [image] } : {}),
      // `site` / `creator` intentionally omitted — no handles in any document.
      // [OWNER INPUT REQUIRED] if social accounts exist.
    },
    robots: index
      ? {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
        }
      : { index: false, follow: false },
  };
}
