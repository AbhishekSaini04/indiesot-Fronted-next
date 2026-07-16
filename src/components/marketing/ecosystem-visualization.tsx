import type { CSSProperties } from 'react';

import { EcosystemNode } from '@/components/marketing/ecosystem-node';
import type { EcosystemNodeData } from '@/types/ecosystem';

export interface EcosystemVisualizationProps {
  readonly root: EcosystemNodeData;
  readonly nodes: readonly EcosystemNodeData[];
  readonly caption: string;
}

/**
 * PART3's SIGNATURE ELEMENT: "Create a coded ecosystem visualization. Nodes:
 * IndieSoft ↓ Dairy360 ↓ Print360 ↓ Nexora. Connect with elegant SVG lines. Subtle
 * animation only. **No mind-map appearance.**"
 *
 * Server Component, CSS-only animation, ZERO JavaScript — and it sits in the hero of
 * `/`, the LCP-critical route, which is why that matters more here than anywhere.
 *
 * STRUCTURE: HTML nodes + one SVG connector layer BEHIND them. The labels are never
 * drawn in SVG — `<text>` scales with the viewBox, which breaks the type scale and
 * PART3's "No arbitrary font sizes", and it will not wrap at 320px. §12.9 bans it
 * outright, which is also why there is no text-alternative problem to solve: the
 * `<ol>` IS the text layer.
 *
 * THE LOAD-BEARING TRICK — `preserveAspectRatio="none"` + `vector-effect=
 * "non-scaling-stroke"`. The connector geometry is expressed in the SAME percentage
 * space as the node grid, so the lines land on node edges at every breakpoint with
 * NO measurement: no `useEffect`, no `ResizeObserver`, no `window` read. That is
 * what keeps this a Server Component and removes it from the hydration surface
 * entirely. Non-uniform scaling would normally distort stroke widths;
 * `non-scaling-stroke` pins them at 1px. And because every segment is axis-aligned —
 * right angles only, no curves — skew is geometrically impossible.
 *
 * **The constraint that makes it accessible is the same one that makes it look like
 * an architecture diagram.**
 */

/** The vertical rail's x position, in viewBox units (= % of width). */
const RAIL_X = 12;
/** Every node's left edge. The rail lives in the gutter to its left. */
const NODE_X = 26;

/**
 * THE GEOMETRY CONTRACT, and the reason the grid below has NO `gap`.
 *
 * These are the node centres in viewBox units, and they are only correct if the four
 * rows are exactly equal. `grid-rows-4` (`repeat(4, 1fr)`) with uniform node heights
 * gives centres at (n + 0.5) × 100 / 4 — 12.5, 37.5, 62.5, 87.5 — deterministically,
 * with no measurement.
 *
 * Add a `gap` and this silently breaks: with rows of height h and gaps of g the
 * centres become n(h+g) + h/2, which depends on a ratio no CSS value here knows.
 * The lines would still render, just slightly off every node, at every breakpoint —
 * the kind of wrong that looks like a rendering bug. **Separation comes from padding
 * INSIDE each row** (part of h, so the rows stay equal), never from grid gap.
 *
 * Uniform node height is therefore not only §12.9's anti-mind-map rule 4 — it is
 * load-bearing for the connectors.
 */
const NODE_CENTERS = [12.5, 37.5, 62.5, 87.5] as const;

interface Segment {
  readonly d: string;
  /** Draw order for the entrance stagger. */
  readonly i: number;
}

/**
 * Derived, never hand-written. §12.9 prints literal `d` strings; deriving them from
 * the same constants the layout uses is what makes the "geometry-locked to the node
 * grid" claim true rather than aspirational — a change to `NODE_X` moves the stubs
 * and the padding together, or it moves neither.
 *
 * Order interleaves rail and stub so the sequence draws top-down in reading order:
 * stub → rail → stub → rail → … That is §12.9's rule 1 — one directional spine,
 * products branching off in reading order — expressed as time as well as space.
 */
function buildSegments(count: number): readonly Segment[] {
  const segments: Segment[] = [];
  let i = 0;

  for (let n = 0; n < count; n++) {
    const y = NODE_CENTERS[n] ?? 0;
    segments.push({ d: `M ${RAIL_X} ${y} L ${NODE_X} ${y}`, i: i++ });

    const next = NODE_CENTERS[n + 1];
    if (n < count - 1 && next !== undefined) {
      segments.push({ d: `M ${RAIL_X} ${y} L ${RAIL_X} ${next}`, i: i++ });
    }
  }

  return segments;
}

export function EcosystemVisualization({ root, nodes, caption }: EcosystemVisualizationProps) {
  const chain = [root, ...nodes];
  const segments = buildSegments(chain.length);

  return (
    <figure className="relative mx-auto w-full max-w-sm" aria-describedby="eco-caption">
      {/* Decoration. The meaning is carried by the <ol> and the figcaption, so this
          is aria-hidden and focusable="false" — the latter because IE-era SVG is
          focusable by default and still is in some AT. */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {/* Monochrome --line, uniform 1px, no arrowheads, no per-branch colour —
            §12.9 rules 2 and 5. A mind map uses organic, tapering, curved branches;
            this is a deployment rail, deliberately the same visual family as
            ArchitectureDiagram. */}
        <g stroke="var(--line)" strokeWidth="1" fill="none" vectorEffect="non-scaling-stroke">
          {segments.map((segment) => (
            <path
              key={segment.d}
              className="eco-line"
              style={{ '--i': segment.i } as CSSProperties}
              d={segment.d}
            />
          ))}
        </g>
      </svg>

      {/* The real, focusable, screen-readable content. An ordered list of four named
          products with their statuses IS the information the graphic conveys. */}
      <ol className="relative grid grid-rows-4" style={{ paddingInlineStart: `${NODE_X}%` }}>
        {chain.map((node, index) => (
          <li key={node.label} className="flex items-center py-2">
            <div className="w-full">
              <EcosystemNode node={node} index={index} isRoot={index === 0} />
            </div>
          </li>
        ))}
      </ol>

      <figcaption id="eco-caption" className="visually-hidden">
        {caption}
      </figcaption>
    </figure>
  );
}
