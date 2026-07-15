import type { PreviewBlock } from '@/types/preview';

type ChartBlock = Extract<PreviewBlock, { kind: 'chart' }>;

export interface PreviewChartProps {
  readonly type: ChartBlock['type'];
  readonly series: ChartBlock['series'];
  readonly label: string;
}

/** The SVG's own coordinate space. Not pixels — see `preserveAspectRatio` below. */
const VIEW_W = 100;
const VIEW_H = 40;

/**
 * Inline SVG. NO CHART LIBRARY — PART6: "No heavy libraries"; PART10: "Build using
 * SVG, CSS, HTML." Server Component. Dairy360 (line) and Nexora (bar).
 *
 * A charting library for two illustrative sparklines would be tens of kilobytes of
 * client JavaScript to draw something that is, at heart, `points.join(' ')`.
 *
 * `preserveAspectRatio="none"` + `vector-effect="non-scaling-stroke"` is the same
 * trick the ecosystem visualization uses: the geometry is expressed in a fixed
 * 100×40 space and stretched to whatever box it lands in, so it is responsive at
 * every breakpoint with ZERO measurement — no `useEffect`, no `ResizeObserver`, no
 * `window` read. That is what keeps this a Server Component. Non-uniform scaling
 * would normally distort the stroke; `non-scaling-stroke` pins it to 1px.
 *
 * Normalisation guards a real edge: a flat series (max === min) is 0/0. It renders
 * as a mid-height line rather than NaN, which is both correct and the honest
 * picture of "no variation".
 *
 * `aria-hidden` — the preview is illustrative and the `<figcaption>` upstream
 * carries the meaning. Never expose invented data to a screen reader as data.
 */
function normalise(series: readonly number[]): readonly number[] {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const span = max - min;
  return series.map((value) => (span === 0 ? 0.5 : (value - min) / span));
}

function LineChart({ series }: { readonly series: readonly number[] }) {
  const points = normalise(series)
    .map((value, index) => {
      const x = series.length === 1 ? VIEW_W / 2 : (index / (series.length - 1)) * VIEW_W;
      // SVG y grows downward; invert so a larger value sits higher.
      const y = VIEW_H - value * (VIEW_H - 4) - 2;
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(' ');

  return (
    <polyline
      points={points}
      fill="none"
      stroke="var(--accent)"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  );
}

function BarChart({ series }: { readonly series: readonly number[] }) {
  const gap = 1;
  const barWidth = VIEW_W / series.length - gap;

  return (
    <>
      {normalise(series).map((value, index) => {
        const height = Math.max(1, value * (VIEW_H - 2));
        return (
          <rect
            key={index}
            x={index * (barWidth + gap)}
            y={VIEW_H - height}
            width={barWidth}
            height={height}
            rx="0.5"
            fill="var(--accent)"
          />
        );
      })}
    </>
  );
}

export function PreviewChart({ type, series, label }: PreviewChartProps) {
  if (series.length === 0) return null;

  return (
    <div className="rounded-md border border-line bg-bg-subtle p-3">
      <p className="text-caption text-ink-muted">{label}</p>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="mt-2 h-16 w-full"
      >
        {type === 'line' ? <LineChart series={series} /> : <BarChart series={series} />}
      </svg>
    </div>
  );
}
