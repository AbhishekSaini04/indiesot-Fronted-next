import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { DashboardPreview } from '@/components/products/dashboard-preview';
import type { DashboardPreviewSpec } from '@/types/preview';

/**
 * Three specs, six primitives, zero bespoke components — that is the claim this
 * section exists to prove. Each spec below is one object; none of them adds a
 * component. Adding a fourth product would add a fourth object and nothing else.
 *
 * WHY THESE SPECS LIVE HERE AND NOT IN `src/content/products.ts`. That file is the
 * real home (§12.10) and it is deliberately `[]` — the product content is
 * [OWNER INPUT REQUIRED] (OQ-6) and the `Product` type is strict enough that a
 * product cannot ship half-populated. These are specimen fixtures for a design-system
 * reference page, not site content: they exist to exercise the primitives, and they
 * move into `products.ts` in Phase 4 when the real material arrives.
 *
 * EVERY NUMBER BELOW IS INVENTED UI SAMPLE DATA. That is not a caveat, it is the
 * rule (PART5: "No fake metrics"): these are illustrative of what a dashboard looks
 * like, never a claim about IndieSoft or its customers. Each caption says so in
 * words, and none of these figures may ever be quoted in marketing copy. A reviewer
 * who finds one in a heading has found a bug.
 */
const DAIRY360: DashboardPreviewSpec = {
  frame: 'browser',
  title: 'dairy360 — collection',
  sidebar: [
    { label: 'Collection' },
    { label: 'Analytics' },
    { label: 'Accounting' },
    { label: 'Inventory' },
    { label: 'Payments' },
  ],
  blocks: [
    {
      kind: 'stats',
      stats: [
        { label: 'Litres today', value: '1,240', delta: '+4.2%', trend: 'up' },
        { label: 'Avg FAT', value: '4.1', delta: '+0.1', trend: 'up' },
        { label: 'Avg SNF', value: '8.5', delta: '0.0', trend: 'flat' },
      ],
    },
    {
      kind: 'chart',
      type: 'line',
      label: 'SNF / FAT trend — last 14 collections',
      series: [8.2, 8.4, 8.3, 8.6, 8.5, 8.7, 8.4, 8.5, 8.8, 8.6, 8.5, 8.9, 8.7, 8.5],
    },
    {
      kind: 'table',
      columns: [
        { label: 'Farmer' },
        { label: 'Shift' },
        { label: 'Litres', align: 'end' },
        { label: 'FAT', align: 'end' },
      ],
      rows: [
        ['A. Sharma', 'Morning', '32.5', '4.2'],
        ['R. Patel', 'Morning', '18.0', '3.9'],
        ['M. Singh', 'Evening', '24.2', '4.4'],
      ],
    },
  ],
  caption:
    'Illustrative preview of the Dairy360 collection dashboard: a sidebar, three summary figures, an SNF and FAT trend chart, and a table of recent collection entries. All values are sample data.',
};

const PRINT360: DashboardPreviewSpec = {
  frame: 'device',
  title: 'Print360',
  topbar: { title: 'Invoice queue', badge: { label: 'Offline', tone: 'warning' } },
  blocks: [
    {
      kind: 'stats',
      stats: [
        { label: 'Queued', value: '7' },
        { label: 'Synced', value: '128', delta: '+12', trend: 'up' },
      ],
    },
    {
      kind: 'table',
      columns: [{ label: 'Invoice' }, { label: 'Status' }, { label: 'Total', align: 'end' }],
      rows: [
        ['INV-2041', 'Queued', '₹1,240'],
        ['INV-2040', 'Printed', '₹880'],
        ['INV-2039', 'Synced', '₹2,150'],
      ],
    },
  ],
  caption:
    'Illustrative preview of the Print360 mobile app showing an offline invoice queue, sync counts, and recent invoices. All values are sample data.',
};

const NEXORA: DashboardPreviewSpec = {
  frame: 'browser',
  title: 'nexora — attendance',
  sidebar: [
    { label: 'Admissions' },
    { label: 'Attendance' },
    { label: 'Examination' },
    { label: 'Communication' },
  ],
  blocks: [
    {
      kind: 'stats',
      stats: [
        { label: 'Present', value: '412' },
        { label: 'Absent', value: '18', delta: '-3', trend: 'down' },
        { label: 'Rate', value: '95.8%', delta: '+0.6', trend: 'up' },
      ],
    },
    {
      kind: 'chart',
      type: 'bar',
      label: 'Attendance by class — this week',
      series: [92, 96, 89, 97, 94, 91, 98],
    },
    {
      kind: 'table',
      columns: [{ label: 'Class' }, { label: 'Teacher' }, { label: 'Present', align: 'end' }],
      rows: [
        ['VIII-A', 'S. Rao', '38 / 40'],
        ['IX-B', 'K. Menon', '41 / 42'],
        ['X-A', 'P. Iyer', '36 / 39'],
      ],
    },
  ],
  caption:
    'Illustrative preview of the Nexora attendance dashboard: a sidebar, summary figures, an attendance-by-class bar chart, and a per-class table. All values are sample data.',
};

export function DashboardPreviewSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="frame='browser' + sidebar + stats → line chart → table">
        <Specimen label="Dairy360 — one spec object, zero bespoke components" className="w-full">
          <DashboardPreview spec={DAIRY360} />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="frame='device' + topbar badge — the variant that prevents a bespoke Print360Preview">
        <Specimen label="Print360 — same six primitives, different form factor" className="w-full">
          <DashboardPreview spec={PRINT360} />
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="frame='browser' + bar chart">
        <Specimen label="Nexora — size='large' (looser padding)" className="w-full">
          <DashboardPreview spec={NEXORA} size="large" />
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}

/**
 * ScrollProgress is `position: fixed` and drives the top of the VIEWPORT, not this
 * pane — so like ThemeToggle it cannot be contained by the frame. There is exactly
 * one instance on this page (mounted by the page, not here), because two fixed bars
 * would stack on the same four pixels.
 *
 * What to verify, by scrolling: the bar tracks scroll with no lag and no smearing
 * (it has no transition — the value already updates once per frame from rAF), and it
 * animates `transform: scaleX()`, never `width`. In devtools, confirm no layout is
 * triggered on scroll.
 */
export function ScrollProgressSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="ScrollProgress — fixed to the viewport; scroll the page to drive it">
        <Specimen label="the live bar is at the very top of the window, not in this pane">
          <p className="text-small text-ink-muted">
            Rendered once by the page. It is <code className="text-ink">aria-hidden</code> — a
            decorative echo of a position the user already occupies — and deliberately not a{' '}
            <code className="text-ink">role=&quot;progressbar&quot;</code>: nothing here is a task
            with a completion state.
          </p>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="a second, inert instance would fight the first — so this is the only one">
        <Specimen label="disabled in-pane; see the top of the window">
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-line">
            <div className="h-full w-1/3 origin-left bg-accent" />
          </div>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
