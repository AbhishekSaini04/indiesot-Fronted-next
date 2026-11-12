import type { MetadataRoute } from 'next';

import { ROUTES, SITEMAP_PRIORITY } from '@/constants/routes';
import { landingPages, landingPath } from '@/content/landing';
import { blogRepository, productRepository } from '@/lib/repositories';
import { absoluteUrl } from '@/lib/url';

/**
 * Every public, indexable page. The certificate portal is deliberately absent: it
 * stays reachable for QR codes on issued certificates but is noindex.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts] = await Promise.all([
    productRepository.getAll(),
    blogRepository.getAll(),
  ]);

  return [
    { url: absoluteUrl(ROUTES.home), priority: SITEMAP_PRIORITY.home },
    { url: absoluteUrl(ROUTES.products), priority: SITEMAP_PRIORITY.products },
    ...products.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      priority: SITEMAP_PRIORITY.productDetail,
    })),
    { url: absoluteUrl(ROUTES.services), priority: SITEMAP_PRIORITY.services },
    { url: absoluteUrl(ROUTES.industries), priority: SITEMAP_PRIORITY.services },
    { url: absoluteUrl(ROUTES.designs), priority: SITEMAP_PRIORITY.services },
    ...landingPages.map((page) => ({
      url: absoluteUrl(landingPath(page)),
      priority: SITEMAP_PRIORITY.services,
    })),
    { url: absoluteUrl(ROUTES.contact), priority: SITEMAP_PRIORITY.contact },
    { url: absoluteUrl(ROUTES.blog), priority: SITEMAP_PRIORITY.blog },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      priority: SITEMAP_PRIORITY.blogPost,
      lastModified: post.updatedAt ?? post.publishedAt,
    })),
    { url: absoluteUrl(ROUTES.about), priority: SITEMAP_PRIORITY.about },
    ...[ROUTES.privacy, ROUTES.terms, ROUTES.refunds].map((path) => ({
      url: absoluteUrl(path),
      priority: SITEMAP_PRIORITY.legal,
    })),
  ];
}
