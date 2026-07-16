import type { CallToAction, Icon } from '@/types/common';

/**
 * Shapes consumed by `src/components/marketing/*`. Each is the minimum a
 * composition needs, not a mirror of a content record — which is what lets one
 * `FeatureGrid` serve the homepage's principles, a product's benefits and the
 * careers page's culture list without any of them knowing about the others.
 */

/**
 * PART4 (Feature Grid): "Alternating layouts. Avoid repetitive grids."
 *
 * PART4's "Benefits Grid" under Career Components IS this type (§12.8) — there is
 * no second component and no second shape.
 */
export interface FeatureItem {
  readonly title: string;
  readonly description: string;
  readonly icon: Icon;
}

/**
 * PART3 (Layout Principles): "Alternating content blocks."
 *
 * `id` is an anchor target, which is why it is required rather than optional: the
 * homepage's services blocks are the same six ids the Phase 5 `/services` AnchorNav
 * jumps to, and a block that cannot be linked to is a block that has to grow an id
 * later.
 */
export interface AlternatingItem {
  readonly id: string;
  readonly eyebrow?: string;
  readonly title: string;
  readonly body: string;
  readonly bullets?: readonly string[];
  /** A code-built visual. PART3 bans stock photos and generic illustrations. */
  readonly media?: React.ReactNode;
}

/**
 * PART5 (Services Page): "Anchor navigation." FIGMA: "Sticky anchor navigation."
 *
 * `id` and `label` rather than `href`: the component owns the `#` and the caller
 * cannot accidentally pass a cross-page URL to an in-page nav. It is also the shape
 * `AlternatingItem` already has half of — `/services` maps one array into both, so
 * the nav and the sections it jumps to cannot disagree about an id.
 */
export interface AnchorItem {
  readonly id: string;
  readonly label: string;
}

/**
 * PART4 (Timeline): "Sequential process. Accessible ordered list."
 *
 * No `step` number field: the position IS the number, and an `<ol>` supplies it.
 * Storing "3" beside the third item is two sources of truth for one fact, and the
 * one that drifts is the stored one.
 *
 * No `icon` either, and that is a deletion rather than an omission. PART5 renders
 * these as "1 Discovery / 2 Planning / …" — the numeral is the marker, so an icon
 * beside it would be a second marker for the same thing, which is exactly PART3's
 * "No decorative icon overload". `FeatureItem` keeps its icon because a principle
 * has no number to carry it.
 */
export interface TimelineStep {
  readonly title: string;
  readonly description: string;
}

/**
 * PART10 (Empty States); PART11: "Explain why. Suggest the next action."
 *
 * The content half of `EmptyState`, so an empty state can be authored in
 * `src/content/` rather than inline at a call site — the same split `CtaBannerContent`
 * makes, and for the same reason. §12.6 names this type on `JobList`'s required
 * `emptyState` prop.
 *
 * `level`, `illustration` and `className` are deliberately NOT here: they are
 * presentation the route decides (A-3 — whether the empty state owns the page's H1
 * depends on the page), not copy the content layer owns.
 */
export interface EmptyStateContent {
  readonly title: string;
  readonly description: string;
  readonly action?: CallToAction;
  readonly secondaryAction?: CallToAction;
}

/**
 * PART4 (CTA Banner): "Large, reusable. **No page-specific copy**."
 *
 * That rule is the reason this type exists. The copy lives in `src/content/cta.ts`
 * as keyed records; the component takes `content` and renders. A `CareersCta`,
 * `ContactCta` and `ProductCta` with copy inline is the duplication §12.8 names.
 */
export interface CtaBannerContent {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly actions: readonly CallToAction[];
}
