import { Boxes, Bot, Cloud, Globe, Monitor, Smartphone } from 'lucide-react';

import type { AlternatingItem, AnchorItem } from '@/types/marketing';
import type { Industry, ServiceGroup, ServiceGroupSummary } from '@/types/service';

/**
 * THE SIX GROUPS. PART5: "Group into six categories only." Build six, not eight or
 * nine — PART1's nine flat service names and CONTENT_DATABASE's eight land inside
 * `capabilities`, a hierarchy rather than a conflict (§14.3.5 maps all nine with
 * zero residue).
 *
 * `id`, `name` and `capabilities` are PART5 VERBATIM. The `id`s are the anchor
 * targets the Phase 5 `/services` AnchorNav jumps to, which is why the homepage's
 * blocks carry them now rather than growing them later.
 *
 * `overview` is WRITTEN FRESH, and it passes §14.4's test: it explains what the
 * service is, in IndieSoft's voice, asserting nothing checkable. No metrics, no
 * client claims, no counts — PART5 §Why IndieSoft: "No fake metrics."
 *
 * Note `Cloud & DevOps` — that ampersand is the exact string motivating the JSON-LD
 * escaping ruling. It appears here and in the `/services` meta description.
 */
export const serviceSummaries: readonly ServiceGroupSummary[] = [
  {
    id: 'product-engineering',
    name: 'Product Engineering',
    overview:
      'We build software products end to end — the kind that runs a business rather than demonstrates one. Multi-tenancy, permissions and reporting are design decisions we make on day one, not retrofits.',
    capabilities: ['SaaS', 'ERP', 'CRM', 'Internal Tools'],
    icon: Boxes,
  },
  {
    id: 'web',
    name: 'Web',
    overview:
      'Sites and applications that stay fast on a mid-range phone and legible to the engineer who inherits them. We treat performance and accessibility as requirements, not as a later audit.',
    capabilities: ['Business Websites', 'Web Applications', 'Portals', 'E-commerce'],
    icon: Globe,
  },
  {
    id: 'mobile',
    name: 'Mobile',
    overview:
      'Applications that work where the work happens, including where the network does not. Print360 is offline-first because a collection centre cannot wait for a signal — that constraint shapes the architecture.',
    capabilities: ['Android', 'iOS', 'React Native', 'Flutter'],
    icon: Smartphone,
  },
  {
    id: 'desktop',
    name: 'Desktop',
    overview:
      'Desktop software for the operations that never moved to a browser — hardware access, local data and long-running work that a tab is the wrong shape for.',
    capabilities: ['Windows', 'Electron', 'Cross-platform'],
    icon: Monitor,
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & DevOps',
    overview:
      'Deployment that is boring on purpose. Reproducible environments, a pipeline that runs on every commit, and a rollback that works at 3am because someone tried it in daylight.',
    capabilities: ['Docker', 'VPS', 'CI/CD', 'Deployment'],
    icon: Cloud,
  },
  {
    id: 'ai',
    name: 'AI',
    overview:
      'AI applied where it removes real work, and declined where it adds a plausible-sounding layer over a solved problem. The interesting engineering is in the retrieval and the guardrails, not the model.',
    capabilities: ['Chatbots', 'Automation', 'Integrations', 'RAG'],
    icon: Bot,
  },
];

/**
 * THE SIX GROUPS AS ALTERNATING BLOCKS — one adapter, two routes.
 *
 * `/` renders these under an `<h2>` and `/services` renders them AS its `<h2>`
 * sections. Same six blocks, same data, same order; the routes differ only in props
 * they pass at the call site (`headingLevel`, `anchorOffset`, `className`), which is
 * exactly the line §12.8 draws — a variant, not a second thing.
 *
 * It lives here rather than inline on either page because Phase 5 is the moment the
 * second call site appears, and two copies of a six-line map is how the homepage and
 * `/services` start describing the same service differently. This is the shape
 * `content/cta.ts` already uses: content exports the record, the component renders it.
 *
 * NO `media` ON ANY BLOCK, and the empty column is why: `AlternatingSections` only
 * splits into two columns when there IS a second thing to put in one, so a block
 * without media is full-width editorial rather than a half-empty grid. A code-built
 * visual per service group is content nobody has written — PART3 bans stock photos
 * and generic illustrations, and the six `DashboardPreview` specs that exist are
 * claims about three PRODUCTS, not illustrations of a service.
 */
export const serviceBlocks: readonly AlternatingItem[] = serviceSummaries.map((group) => ({
  id: group.id,
  title: group.name,
  body: group.overview,
  bullets: group.capabilities,
}));

/**
 * The `/services` AnchorNav's six jump targets, derived from the same array the
 * sections render. PART5: "Anchor navigation."
 *
 * Derived, never hand-listed: an anchor nav whose ids drift from the sections is a
 * link that silently scrolls nowhere, which is the exact failure `content/cta.ts`'s
 * live-target set exists to catch and which no gate would report.
 */
export const serviceAnchors: readonly AnchorItem[] = serviceSummaries.map((group) => ({
  id: group.id,
  label: group.name,
}));

/**
 * THE `/services` PAGE RECORDS — Phase 5 shipped without them, and they are still
 * empty. `serviceGroups` is what PART5's five-field category needs in full; the page
 * renders three of those five from `serviceSummaries` above.
 *
 * `ServiceGroup` additionally requires `deliverables` and `technologies`, and both
 * are [OWNER INPUT REQUIRED]:
 *
 * - **`technologies`** is a checkable claim about IndieSoft's stack. §14.3.10
 *   establishes the stack is unconfirmed — it is the same fact that makes the "Why
 *   We Chose PostgreSQL + Prisma" blog post unwriteable. Print360's highlights
 *   (React Native, Bluetooth, offline-first) are the ONLY technology facts any
 *   document supplies about anything.
 * - **`deliverables`** — PART5 names the section and supplies no content.
 * - **`cta`** — PART5 gives each category a CTA and names no destination. §11.5
 *   renders it as `Button variant="link"` per group. The page closes with the shared
 *   `contactCta` band instead, which is the one destination that resolves in v1.
 *
 * THE LEDGER, field by field, with the PART5 §Services Page section each one blocks:
 *
 *     TODO(owner): deliverables   PART5 "Typical Deliverables"
 *     TODO(owner): technologies   PART5 "Technologies" · §14.3.10: stack unconfirmed
 *     TODO(owner): cta            PART5 "CTA" — per category, no destination named
 *
 * So `/services` renders 2 of PART5's 5 per-category fields — Overview and
 * Capabilities. (The anchor nav is not one of the five; PART5 asks for it
 * separately, and it ships.) Populate all six groups together
 * when the content arrives — §15.3's objection to optional fields is "some render this
 * section and some don't", and today all six lack the same three, so the page is
 * consistent. Filling `technologies` for Mobile and not for Web is the day that stops
 * being true.
 */
export const serviceGroups: readonly ServiceGroup[] = [];

/**
 * PART5 §Services Page: "Industries section at bottom." That is the entire
 * specification — no document names a single industry.
 *
 * Dairy and K–12 education are *inferable* from the product list, but "industries we
 * serve" is a claim about the company's client base and the honesty rule forbids
 * inventing it. [OWNER INPUT REQUIRED]. If the answer is "only the two our own
 * products address", that is a legitimate two-entry section — but it has to be said
 * by the owner, not assumed by us.
 */
export const industries: readonly Industry[] = [];
