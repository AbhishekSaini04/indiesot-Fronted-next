import { Factory, GraduationCap, Printer } from 'lucide-react';

import { ROUTES } from '@/constants/routes';
import type { Product, ProductSummary } from '@/types/product';

/**
 * THE HOMEPAGE'S PRODUCT CARDS. Every string here is supplied by a document
 * (§14.3.4) — `status` is agreed by all three, and `summary`, `cta.label` and
 * `highlights` are verbatim. Nothing below is invented except the icons, which are
 * a design choice, and the dashboard specs, which are covered by their own rule.
 *
 * WHY THIS IS `ProductSummary` AND NOT `Product`. The full record demands
 * `overview`, `features` (each answering what/why/who), `stack` (a reason per
 * item), `roadmap` and `faqs` — all [OWNER INPUT REQUIRED] (OQ-6), and every one of
 * them *product-page* content. The homepage card needs none of it. See
 * `types/product.ts` for the split; `products` below stays empty and Phase 4 stays
 * deferred.
 *
 * THE DASHBOARD SPECS ARE INVENTED ILLUSTRATIVE SAMPLE DATA, and that is sanctioned
 * rather than tolerated: §12.10 mandates code-built previews and rules that every
 * figure in them is UI sample data. Three enforcement rules apply and all three are
 * honoured here — obviously illustrative values, an explicitly descriptive caption,
 * and **no preview number may ever surface in marketing copy**. A reviewer who finds
 * one of these figures quoted in a heading has found a bug.
 */
export const productSummaries: readonly ProductSummary[] = [
  {
    slug: 'dairy360',
    name: 'Dairy360',
    status: 'Available',
    summary:
      'Multi-tenant Dairy ERP for milk collection, analytics, accounting, inventory and payments.',
    highlights: [
      'Multi-tenant Dairy ERP',
      'Milk Collection',
      'SNF/FAT Analytics',
      'Accounting',
      'Inventory',
      'Payments',
    ],
    cta: { label: 'Explore Dairy360', href: '/products/dairy360' },
    icon: Factory,
    dashboard: {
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
    },
  },
  {
    slug: 'print360',
    name: 'Print360',
    status: 'Available',
    summary: 'Offline-first thermal printing platform built for Android devices.',
    highlights: ['Offline-first', 'React Native', 'Bluetooth Printing', 'QR', 'Invoices'],
    cta: { label: 'Explore Print360', href: '/products/print360' },
    icon: Printer,
    dashboard: {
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
    },
  },
  {
    slug: 'nexora',
    name: 'Nexora',
    status: 'In Development',
    summary: 'Modern K–12 school ERP ecosystem for administration and communication.',
    highlights: ['Admissions', 'Attendance', 'Examination', 'Communication'],
    // CONTENT_DATABASE, verbatim. Note it is NOT "Explore Nexora": the product is In
    // Development, and the CTA the document supplies is the honest one.
    cta: { label: 'View roadmap', href: '/products/nexora' },
    icon: GraduationCap,
    dashboard: {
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
    },
  },
];

/** PART5 §Products, verbatim — the section terminator on the homepage. */
export const allProductsCta = { label: 'View all products', href: ROUTES.products } as const;

/**
 * EMPTY BECAUSE THE SOURCE MATERIAL IS NOT IN THIS REPOSITORY — not because nobody
 * has looked.
 *
 * `productSummaries` above IS the consolidation. Every fact any file in this
 * repository states about Dairy360, Print360 and Nexora is already in it. The search
 * covered all 47 tracked documents, the full git history (nothing has ever been
 * deleted), and the parent directory. The complete inventory of what exists:
 *
 * | Field       | Source                                             |
 * |-------------|----------------------------------------------------|
 * | `name`      | PART1 · PART5 · CONTENT_DATABASE · MASTER_PROMPT    |
 * | `status`    | PART1 · PART5 · CONTENT_DATABASE — all three agree  |
 * | `summary`   | CONTENT_DATABASE §Product Inventory, verbatim       |
 * | `cta.label` | CONTENT_DATABASE §Product Inventory, verbatim       |
 * | `highlights`| PART5 §Products, verbatim                           |
 * | `slug`      | derived from `name` per PART8                       |
 *
 * That is the whole of it. There is no seventh row.
 *
 * WHY THERE IS NO MORE, and this is the load-bearing citation —
 * **PART9 §Repository Principles, verbatim:**
 *
 *   > "This repository is the public marketing website for IndieSoft.
 *   >  It is **not** the codebase for Dairy360, Print360 or Nexora.
 *   >  Each product lives in its own repository and is represented here through
 *   >  marketing pages."
 *
 * So there is no product code, no product README and no product architecture doc to
 * consolidate FROM. Those repositories are not present here or beside this one.
 *
 * `Product` additionally requires `description`, `overview`, `features` (each
 * answering what/why/who — PDG: "Do not list features without context"), `stack`
 * (a reason per item — PDG: "Avoid logo walls without explanation"), `roadmap` and
 * `faqs`. None of the six appears in any file in this repository. Writing them from
 * the six rows above would be inventing features for shipped software, which is the
 * one thing the honesty rule forbids outright.
 *
 * NOTE ON PostgreSQL + Prisma, because it looks like a lead and is not: those
 * strings appear in PART13 and INTEGRATION.md, which describe a **future backend for
 * this website**, and in a blog title. Neither is a claim about any product's stack.
 * §14.3.10 flags that title's premise as unconfirmed for exactly this reason.
 *
 * TO UNBLOCK, in order of directness:
 *   1. Point this repo at the three product repositories — their READMEs and
 *      architecture docs are, per PART9, where this content already lives.
 *   2. Or paste the equivalent material in, from whatever documents those repos hold.
 *
 * Either way it is consolidation, not authorship. Until then Phase 4's product PAGES
 * are blocked — though `/products`, the LISTING, needs only `productSummaries` and is
 * buildable today (ROADMAP Milestone 5's first item).
 */
export const products: readonly Product[] = [];
