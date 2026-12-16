import type { MetadataRoute } from 'next';

import { SITE } from '@/lib/site';
import { absoluteUrl } from '@/lib/url';

/**
 * PART6: "Allow indexing. Disallow only internal/dev routes. Example exclusions:
 * /dev/* /api/* (future)." §16.5. Served at `/robots.txt`.
 *
 * `/api/` has no routes in v1 — the contact and apply submissions are mocks, and the
 * one Server Action is not a route. PART6 lists it anyway, and a pre-emptive
 * path-prefix disallow is harmless, standard, and already covers PART13's
 * `/api/v1/*` for the day the backend lands.
 *
 * ═══ `/dev/kitchen-sink` IS MANDATORY *AND* DISALLOWED — NOT A CONFLICT ════════
 *
 * PART4 requires the page ("Render every primitive"); PART6 keeps it out of the
 * index. It ships and serves as the project's only visual-regression reference;
 * robots only stops crawling.
 *
 * **AND `Disallow` IS NOT THE GUARANTEE.** This is the subtlety worth the paragraph:
 * `Disallow` prevents *crawling*, not *indexing* of a URL discovered elsewhere —
 * Google can list a disallowed URL it found in a link, showing the bare path with no
 * snippet. Worse, a disallowed page's `noindex` is **never read**, because reading it
 * requires the crawl the disallow forbids. So the three mechanisms are ordered:
 *
 * 1. The route exports `index: false` via `buildMetadata({ index: false })` — the
 *    actual instruction, already shipped in Phase 1.
 * 2. It is absent from `sitemap.ts` — we never volunteer it.
 * 3. **Nothing indexable links to it.** That is the real protection, and it is a
 *    placement rule no file can enforce. Do not add a kitchen-sink link to the
 *    footer "for convenience".
 *
 * `host` is `SITE.url` — the apex, `https://indiesoft.in`. It is a non-standard
 * directive that only Yandex documents, and it is harmless elsewhere; it costs one
 * line and states the canonical host for the crawlers that read it.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/dev/', '/api/', '/cdn-cgi/'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE.url,
  };
}
