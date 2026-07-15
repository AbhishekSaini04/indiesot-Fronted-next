/**
 * The dashboard-preview contract.
 *
 * Mandated five times over (PART3, PART4, PART7, PART10, PDG), always with the same
 * two words attached: **reusable blocks**. This file is what makes that true —
 * `DashboardPreview` switches over `blocks` and renders primitives, so the three
 * product previews are CONTENT, not three hand-built layouts.
 *
 * The test this design exists to pass: adding a fourth product means adding one
 * spec object and ZERO new components.
 *
 * HONESTY — the strictest rule attached to these types. Every number that reaches
 * `PreviewStat.value`, `PreviewChart.series` or a `PreviewCell` is invented UI
 * sample data. It must never be framed as a company or customer metric (PART5: "No
 * fake metrics"), and it must never be quoted in marketing copy. A reviewer who
 * finds a preview figure in a heading has found a bug.
 */

export interface PreviewNavItem {
  readonly label: string;
}

export interface PreviewBadge {
  readonly label: string;
  readonly tone?: 'neutral' | 'success' | 'warning';
}

export interface PreviewStat {
  readonly label: string;
  readonly value: string;
  readonly delta?: string;
  readonly trend?: 'up' | 'down' | 'flat';
}

export interface PreviewColumn {
  readonly label: string;
  /** `end` for numeric columns, so figures align on their last digit. */
  readonly align?: 'start' | 'end';
}

export type PreviewCell = string;

export type PreviewBlock =
  | { readonly kind: 'stats'; readonly stats: readonly PreviewStat[] }
  | {
      readonly kind: 'chart';
      readonly type: 'bar' | 'line';
      readonly series: readonly number[];
      readonly label: string;
    }
  | {
      readonly kind: 'table';
      readonly columns: readonly PreviewColumn[];
      readonly rows: readonly (readonly PreviewCell[])[];
    };

export interface DashboardPreviewSpec {
  /**
   * `device` is not decoration. It is specifically what stops Print360 — the one
   * product whose form factor differs — from becoming a bespoke `Print360Preview`.
   * It is the single place this abstraction would break if the variant didn't exist.
   */
  readonly frame: 'browser' | 'app' | 'device';
  readonly title: string;
  readonly sidebar?: readonly PreviewNavItem[];
  readonly topbar?: { readonly title: string; readonly badge?: PreviewBadge };
  readonly blocks: readonly PreviewBlock[];
  /**
   * REQUIRED. The mock UI is `aria-hidden`, so this is the only thing a screen
   * reader gets — it carries the entire meaning, in text. Keep it explicitly
   * descriptive ("Illustrative preview of the Dairy360 collection dashboard") so it
   * also discharges the honesty rule above.
   */
  readonly caption: string;
}
