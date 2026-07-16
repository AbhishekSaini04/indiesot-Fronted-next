import Link from 'next/link';
import type { CSSProperties } from 'react';

import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { EcosystemNodeData } from '@/types/ecosystem';

export interface EcosystemNodeProps {
  readonly node: EcosystemNodeData;
  /** Drives the entrance stagger via `--i`. Position in the chain, not an id. */
  readonly index: number;
  readonly isRoot?: boolean;
}

/**
 * One node in the signature ecosystem visualization. Server Component.
 *
 * Extracted from `ecosystem-visualization.tsx` to keep the parent under PART2's
 * ~300-line rule (§12.11 flags that file by name).
 *
 * THE ANTI-MIND-MAP RULES LIVE HERE, and they are falsifiable at review (§12.9):
 *
 * - **Rectangular nodes from the `Card` token set** — same radius, border and
 *   padding as every other card on the site. Never ellipses, never bubbles. That is
 *   rule 3, and using the real `Card` is how it stays true without anyone
 *   remembering it.
 * - **Uniform node size.** A mind map encodes hierarchy through size; here the root
 *   is distinguished only by its label. `isRoot` therefore changes NO geometry — it
 *   changes whether the node is a link, because IndieSoft is not a page you navigate
 *   to from its own hero.
 * - **No per-branch colour.** The accent appears at most once in the whole graphic
 *   (PART3: "Minimal color accents").
 *
 * PART7 — "Never rely on color alone": the status is a `Badge` rendering the status
 * TEXT, so a screen-reader user gets an ordered list of named products with their
 * statuses, which is the actual information the graphic carries.
 *
 * The link wraps the whole card, so the target is the card — comfortably past
 * PART3's 44×44 minimum without a `hit-area` overlay.
 */
export function EcosystemNode({ node, index, isRoot = false }: EcosystemNodeProps) {
  const body = (
    <Card
      variant="outlined"
      interactive={!isRoot}
      className="flex items-center justify-between gap-3 p-4"
    >
      <span className="text-h4 text-ink">{node.label}</span>
      {node.status ? (
        <Badge variant="status" status={node.status}>
          {node.status}
        </Badge>
      ) : null}
    </Card>
  );

  return (
    <div className="eco-node" style={{ '--i': index } as CSSProperties}>
      {node.href !== undefined && !isRoot ? (
        <Link href={node.href} className="block rounded-lg">
          {body}
        </Link>
      ) : (
        body
      )}
    </div>
  );
}
