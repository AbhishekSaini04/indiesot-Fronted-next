import { SITE } from '@/lib/site';

/**
 * Route-relative path (leading slash, no trailing slash) -> absolute URL.
 *
 * PART6: "Canonical URLs generated from SITE.url only. Never hardcode domains."
 * This function exists so that `site.ts` stays configuration only (no behaviour),
 * and so that exactly one module composes a URL.
 */
export const absoluteUrl = (path: string): string => `${SITE.url}${path}`;
