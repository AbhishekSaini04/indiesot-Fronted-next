import { Accessibility, Boxes, Gauge, LifeBuoy, ShieldCheck, Wrench } from 'lucide-react';

import type { FeatureItem } from '@/types/marketing';

/**
 * PART5 §Why IndieSoft — the six principle LABELS are verbatim. The descriptions are
 * written fresh, and this section is the sharpest test of the honesty rule in the
 * whole homepage, because PART5 attaches the constraint to this exact section:
 *
 *   > "No fake metrics."
 *
 * So: no numbers, no counts, no percentages, no uptime figures, no "trusted by",
 * no years-of-experience. Not one of the six descriptions below contains a digit,
 * and that is deliberate rather than incidental.
 *
 * §14.4's test for what is writeable: does the sentence assert a fact about
 * IndieSoft, its clients, its people or its results that only the owner knows? Then
 * it is an owner fact. Does it explain how good engineering is done, in IndieSoft's
 * voice, asserting nothing checkable? Then write it fresh. Every line below is the
 * second kind — a stated value, not a claim.
 *
 * PART3 §Copywriting also binds here: sentence case, specific language, and none of
 * "cutting-edge / world-class / revolutionary / empowering / seamless / unlock".
 */
export const principles: readonly FeatureItem[] = [
  {
    title: 'Product-first mindset',
    description:
      'We build our own products, so we live with the decisions we make. That changes what you optimise for — the second year matters more than the first demo.',
    icon: Boxes,
  },
  {
    title: 'Maintainable architecture',
    description:
      'We optimise for the engineer reading this code in three years, who will not have the context we have today. Boring, obvious and greppable beats clever every time.',
    icon: Wrench,
  },
  {
    title: 'Performance',
    description:
      'Speed is a design constraint, not a phase at the end. We budget it, measure it on a mid-range phone, and treat a regression as a bug rather than a trade-off.',
    icon: Gauge,
  },
  {
    title: 'Accessibility',
    description:
      'Keyboard operability, real semantics and legible contrast are requirements we build against, not an audit we survive. If it only works with a mouse, it does not work.',
    icon: Accessibility,
  },
  {
    title: 'Security',
    description:
      'Least privilege, validated input and dependencies we can account for. We prefer the platform to a package, and a package we have read to one we have heard of.',
    icon: ShieldCheck,
  },
  {
    title: 'Long-term support',
    description:
      'Software is a commitment, not a delivery. We plan for upgrades, handover and the day someone else maintains it — including the day that someone is not us.',
    icon: LifeBuoy,
  },
];
