import type { JsonLdSchema } from '@/types/json-ld';
import { serializeJsonLd } from '@/utils/serialize-json-ld';

export interface JsonLdProps {
  readonly schema: JsonLdSchema;
}

/**
 * PART6: "Create reusable JsonLd component. … Use typed objects."
 *
 * SERVER COMPONENT. No "use client". Ever.
 *
 * THIS IS NOT A THIN WRAPPER — IT IS A BUG FIX. See `utils/serialize-json-ld.ts`
 * for the full account: React escapes text children and `<script>` is a raw-text
 * element, so a naively-rendered `"Cloud & DevOps"` reaches crawlers as
 * `Cloud &amp; DevOps`. The value of this component is that the escaping happens in
 * exactly one place and cannot be forgotten at a call site.
 *
 * The schema is rendered as `<script>` CHILDREN, never via
 * `dangerouslySetInnerHTML` — which sidesteps PART6's "unless audited" clause by
 * avoiding the API entirely. Because `serializeJsonLd` leaves nothing for React to
 * escape, both rendering paths would emit identical bytes anyway; children is
 * simply the one that needs no audit.
 *
 * The prop is `schema`, not `data` (§12.1, §23.2 — both explicit, and §12 is the
 * authoritative inventory). §18.3's snippet says `data`; it is the outlier and does
 * not govern.
 *
 * One `<script>` per schema — Google supports multiple blocks, and cross-referencing
 * via `@id` is less code than `@graph` merge logic.
 */
export function JsonLd({ schema }: JsonLdProps) {
  return <script type="application/ld+json">{serializeJsonLd(schema)}</script>;
}
