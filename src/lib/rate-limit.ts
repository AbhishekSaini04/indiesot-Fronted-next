import 'server-only';

import { headers } from 'next/headers';

/**
 * Per-IP fixed-window rate limit for Server Actions.
 *
 * ponytail: in-memory, so each serverless instance counts on its own and a cold start
 * resets the count. It stops a single client hammering one instance; for a hard,
 * global limit add a Vercel Firewall rate-limit rule (or a Redis store) in front.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();
const MAX_KEYS = 5000;

/** The client IP as Vercel reports it. Falls back to one shared bucket. */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get('x-real-ip') ?? h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
}

/** Returns true when this key is still within `limit` hits per `windowMs`. */
export function allow(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size >= MAX_KEYS) {
      for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
      if (buckets.size >= MAX_KEYS) buckets.clear();
    }
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}
