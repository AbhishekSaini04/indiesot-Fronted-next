import { PreviewChart } from '@/components/products/preview/preview-chart';
import { PreviewFrame } from '@/components/products/preview/preview-frame';
import { PreviewSidebar } from '@/components/products/preview/preview-sidebar';
import { PreviewStatRow } from '@/components/products/preview/preview-stat-row';
import { PreviewTable } from '@/components/products/preview/preview-table';
import { PreviewTopbar } from '@/components/products/preview/preview-topbar';
import type { DashboardPreviewSpec, PreviewBlock } from '@/types/preview';
import { cn } from '@/utils/cn';

export type DashboardPreviewSize = 'card' | 'large';

export interface DashboardPreviewProps {
  readonly spec: DashboardPreviewSpec;
  readonly size?: DashboardPreviewSize;
  readonly className?: string;
}

/**
 * Renders one block. The exhaustive switch is what makes `PreviewBlock` a contract
 * rather than a suggestion: adding a `kind` without handling it here fails the
 * build at `never`, instead of rendering nothing at runtime.
 */
function PreviewBlockRenderer({ block }: { readonly block: PreviewBlock }) {
  switch (block.kind) {
    case 'stats':
      return <PreviewStatRow stats={block.stats} />;
    case 'chart':
      return <PreviewChart type={block.type} series={block.series} label={block.label} />;
    case 'table':
      return <PreviewTable columns={block.columns} rows={block.rows} />;
    default: {
      const exhaustive: never = block;
      return exhaustive;
    }
  }
}

/**
 * PART3: "handcrafted using HTML/CSS. No screenshots." PART4: "Built using CSS. No
 * screenshots. Reusable blocks." Mandated five times over, always with those two
 * words attached.
 *
 * Server Component. Zero JavaScript. No chart library.
 *
 * THE COMPOSITION RULE THAT PREVENTS DUPLICATION: this is data-driven, not three
 * hand-built layouts. It switches over `spec.blocks` and renders primitives, so the
 * three product previews are CONTENT — they live in `src/content/products.ts` —
 * not code. Adding a fourth product means adding one spec object and ZERO new
 * components. That is the test this design exists to pass; a `Print360Preview` in a
 * PR is the failure it exists to prevent.
 *
 * This orchestrator stays ~60 lines for the same reason. Hand-laying out three
 * products here would be the ~600-line component §12.11 flags.
 *
 * ACCESSIBILITY — the whole mock UI is `aria-hidden` and the `<figcaption>` carries
 * the meaning in text. This is deliberate and it is not laziness: every figure in
 * the preview is invented sample data, and exposing it to a screen reader would
 * present fiction as data. The caption is `visually-hidden` rather than absent so
 * the information is still available — a screen-reader user gets a sentence
 * describing the dashboard, which is the actual content. PART3: "Meaningful alt
 * text."
 */
export function DashboardPreview({ spec, size = 'card', className }: DashboardPreviewProps) {
  const hasSidebar = spec.sidebar !== undefined && spec.sidebar.length > 0;

  return (
    <figure className={cn('w-full', className)}>
      <div aria-hidden="true">
        <PreviewFrame variant={spec.frame} title={spec.title}>
          <div className="flex">
            {hasSidebar ? <PreviewSidebar items={spec.sidebar ?? []} /> : null}

            <div className="min-w-0 flex-1">
              {spec.topbar ? (
                <PreviewTopbar title={spec.topbar.title} badge={spec.topbar.badge} />
              ) : null}

              <div className={cn('flex flex-col', size === 'large' ? 'gap-4 p-4' : 'gap-3 p-3')}>
                {spec.blocks.map((block, index) => (
                  <PreviewBlockRenderer key={`${block.kind}-${index}`} block={block} />
                ))}
              </div>
            </div>
          </div>
        </PreviewFrame>
      </div>

      <figcaption className="visually-hidden">{spec.caption}</figcaption>
    </figure>
  );
}
