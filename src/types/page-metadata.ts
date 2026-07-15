/**
 * PART2's type layer names this interface `Metadata`. That collides with
 * `import type { Metadata } from 'next'`, which every route file needs for
 * `export const metadata: Metadata`. Hence `PageMetadata`.
 *
 * `PageMetadata` is what a content record declares; `Metadata` is what a route
 * exports. They are different objects and must not be conflated.
 */
export interface PageMetadata {
  readonly title: string;
  readonly description: string;
  /** Route-relative. The canonical is derived from SITE.url — never store a full URL. */
  readonly path: string;
  /** PART6: "Keywords (minimal)". */
  readonly keywords?: readonly string[];
  readonly openGraph?: {
    readonly title?: string;
    readonly description?: string;
  };
  readonly twitter?: {
    readonly title?: string;
    readonly description?: string;
  };
  readonly robots?: { readonly index: boolean; readonly follow: boolean };
}

/** The `/blog/[slug]` extension. */
export interface ArticleMetadata {
  /** ISO 8601. */
  readonly publishedTime: string;
  readonly modifiedTime?: string;
  readonly authors?: readonly string[];
  /** PART9 blog categories. */
  readonly section?: string;
  readonly tags?: readonly string[];
}

/** What `buildMetadata()` accepts. */
export interface BuildMetadataInput {
  /** Title WITHOUT the site suffix. Omit ONLY on the home page. */
  readonly title?: string;
  /** Meta description. Target 110–160 chars. Required on every indexable route. */
  readonly description: string;
  /** Route-relative path. Leading slash, no trailing slash, no domain. */
  readonly path: string;
  /** Route-relative OG image. Defaults to the route's own opengraph-image. */
  readonly image?: string;
  /** PART6: "Keywords (minimal)". Omit unless genuinely descriptive. */
  readonly keywords?: readonly string[];
  /** false for /dev/*. Default true. */
  readonly index?: boolean;
  readonly type?: 'website' | 'article';
  readonly article?: ArticleMetadata;
}
