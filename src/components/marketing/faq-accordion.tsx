import { ChevronDown } from 'lucide-react';

import { Heading } from '@/components/ui/heading';
import type { FAQ, FAQCategory } from '@/types/faq';
import { cn } from '@/utils/cn';

export interface FaqAccordionProps {
  readonly items: readonly FAQ[];
  /** `/contact` groups by its five categories; a product page's ~5 FAQs do not. */
  readonly groupByCategory?: boolean;
  readonly className?: string;
}

/**
 * PART4 (FAQ Accordion): "Keyboard accessible. Uses aria-expanded. Animated with
 * CSS." PART5 §FAQ; PDG §FAQ. **SERVER COMPONENT** — native `<details>`/`<summary>`,
 * zero JavaScript. Reused by `/contact` and all three product pages (§12.8).
 *
 * ═══ WHY NATIVE, AND WHY THIS IS NOT A SHORTCUT ════════════════════════════════
 *
 * PART4's "Uses aria-expanded" names a MECHANISM; the native disclosure exposes
 * expanded/collapsed to assistive tech without it, which satisfies PART4's intent.
 * PART9 says "Prefer built-in browser APIs". And a `useState` accordion would make
 * this client on `/contact` **and all three product pages** — four routes paying for
 * a widget the platform ships. Settled in §12.4.
 *
 * Do not add `aria-expanded` by hand. On a `<summary>` it is redundant at best; the
 * browser already maps `<details open>` to the expanded state, and a hand-written
 * attribute would go stale the moment the user clicks, because nothing is listening.
 *
 * **RIDER 1 — FAQPage JSON-LD REQUIRES THE ANSWERS IN THE DOM.** `<details>` keeps
 * them there when collapsed; it hides them with `content-visibility`, not by
 * unmounting. A JS accordion that unmounts closed answers would silently invalidate
 * the schema on four routes — the page would look identical and Google would see
 * questions with no answers. This is the load-bearing reason for the whole ruling.
 *
 * **RIDER 2 — THE ANIMATION IS `grid-template-rows: 0fr → 1fr`** (globals.css §11),
 * a DOCUMENTED deviation from PART7's "Avoid animating: height", recorded in
 * DESIGN.md rather than silently violated. The justification is precise: a layout
 * shift within 500ms of a user interaction is excluded from CLS **by definition**, so
 * the metric PART7's rule protects is not at risk. The alternative — animating
 * `height` to a measured pixel value — needs JavaScript, which is the thing this
 * component exists to avoid.
 *
 * `[&::-webkit-details-marker]:hidden` and `list-style: none` remove the platform
 * triangle; the chevron is ours and rotates via `group-open`. It is `aria-hidden`:
 * the disclosure state is already announced, and "chevron" is not information.
 *
 * NO `open` ON ANY ITEM. A first-item-open default is a real design choice, and the
 * wrong one here: it makes the first question look answered and the rest look like a
 * list of links, and it costs a scroll on mobile for every visitor who wanted the
 * fourth question.
 */

/** PART5's five, in PART5's order. A category with no questions renders nothing. */
const CATEGORY_ORDER: readonly FAQCategory[] = [
  'Company',
  'Products',
  'Services',
  'Careers',
  'Support',
];

function FaqItem({ item }: { readonly item: FAQ }) {
  return (
    <details
      // `name` makes these an exclusive accordion — opening one closes its siblings,
      // natively, with no JS. Scoped per group so opening a Products question does
      // not close a Company one; the two groups are separate lists to a reader.
      name={`faq-${item.category.toLowerCase()}`}
      className="group border-b border-line"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-body font-medium text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        {item.question}
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 text-ink-muted transition-transform duration-(--duration-fast) group-open:rotate-180"
        />
      </summary>

      {/* The 0fr -> 1fr grid trick needs this exact three-element nesting: the grid
          parent animates its row size, and the child MUST carry `min-h-0` or it
          refuses to shrink below its content height and nothing animates. */}
      <div className="faq-answer grid">
        <div className="min-h-0 overflow-hidden">
          <p className="pb-4 pr-8 text-body text-ink-muted">{item.answer}</p>
        </div>
      </div>
    </details>
  );
}

export function FaqAccordion({ items, groupByCategory = false, className }: FaqAccordionProps) {
  if (items.length === 0) return null;

  if (!groupByCategory) {
    return (
      <div className={cn('border-t border-line', className)}>
        {items.map((item) => (
          <FaqItem key={item.id} item={item} />
        ))}
      </div>
    );
  }

  // Authored pre-grouped in `content/faq.ts`, so this is a filter rather than a
  // `groupBy` — §18's utility audit omits that helper for exactly this reason.
  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    items: items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <div className={cn('flex flex-col gap-12', className)}>
      {groups.map((group) => (
        <section key={group.category} aria-labelledby={`faq-${group.category.toLowerCase()}`}>
          {/* level 3: `/contact`'s page heading is the h2 above this list. */}
          <Heading level={3} id={`faq-${group.category.toLowerCase()}`}>
            {group.category}
          </Heading>

          <div className="mt-4 border-t border-line">
            {group.items.map((item) => (
              <FaqItem key={item.id} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
