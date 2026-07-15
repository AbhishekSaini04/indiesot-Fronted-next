import type { PreviewCell, PreviewColumn } from '@/types/preview';
import { cn } from '@/utils/cn';

export interface PreviewTableProps {
  readonly columns: readonly PreviewColumn[];
  readonly rows: readonly (readonly PreviewCell[])[];
}

/**
 * Mock data table. Server Component. All three products.
 *
 * THIS IS NOT `ui/table.tsx`, AND THAT IS THE POINT. §12.12 defers a real table
 * primitive because no v1 route renders tabular data. This is a different,
 * NON-SEMANTIC component: it renders `<div>`s, not `<table>`/`<th>`/`<td>`.
 *
 * The reason is the honesty rule, expressed in markup. Every cell here is invented
 * sample data. A real `<table>` announces itself to a screen reader as a data table
 * — "table, 4 columns, 3 rows" — and invites a user to navigate it cell by cell as
 * though the figures meant something. They do not. The whole preview is
 * `aria-hidden` upstream, and using non-semantic markup means the semantics never
 * existed to be suppressed in the first place. Never expose fake rows as data.
 *
 * PART10's striped/hover treatment is honoured as striping only. There is no hover:
 * PART10 says "Hover only when interactive", and nothing here is.
 */
export function PreviewTable({ columns, rows }: PreviewTableProps) {
  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div
        className="grid gap-2 border-b border-line bg-bg-subtle px-3 py-2"
        style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
      >
        {columns.map((column) => (
          <span
            key={column.label}
            className={cn(
              'truncate text-caption font-medium text-ink-muted',
              column.align === 'end' && 'text-right',
            )}
          >
            {column.label}
          </span>
        ))}
      </div>

      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={cn(
            'grid gap-2 px-3 py-2',
            // Striping. --line-muted, not --line: a stripe is a reading aid, and at
            // --line's contrast it would read as a border on every row.
            rowIndex % 2 === 1 && 'bg-line-muted',
          )}
          style={{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }}
        >
          {row.map((cell, cellIndex) => (
            <span
              key={cellIndex}
              className={cn(
                'truncate text-caption text-ink',
                columns[cellIndex]?.align === 'end' && 'text-right',
              )}
            >
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
