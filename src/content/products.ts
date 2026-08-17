import { Factory, Printer } from 'lucide-react';

import { ROUTES } from '@/constants/routes';
import type { Product, ProductSummary } from '@/types/product';

/**
 * THE THREE PRODUCTS. Every string here is supplied by a document (§14.3.4) —
 * `status` is agreed by PART1, PART5 and CONTENT_DATABASE, and `summary`,
 * `cta.label` and `highlights` are verbatim. Nothing below is invented except the
 * icons, which are a design choice, and the dashboard specs, which are covered by
 * their own rule.
 *
 * ═══ THE TODO(owner) LEDGER — what each product is still missing ════════════════
 *
 * These six fields are optional on `Product` and absent from all three records. Each
 * is a PDG page section that therefore does not render. This is the complete list;
 * there is nothing missing that is not named here.
 *
 *   TODO(owner): description  — PDG §2 sets it up; PART11: ≤120 words before features
 *   TODO(owner): overview     — PDG page section 2
 *   TODO(owner): features     — PDG page section 4. Each must answer what/why/who.
 *                               PDG: "Do not list features without context."
 *                               `highlights` CANNOT substitute — §15.3 is explicit
 *                               that flat strings and contextual features are
 *                               different fields for different surfaces.
 *   TODO(owner): stack        — PDG page section 7. A REASON PER ITEM;
 *                               PDG: "Avoid logo walls without explanation."
 *   TODO(owner): roadmap      — PDG page section 9, Now/Next/Future.
 *                               PDG: "Do not promise dates unless confirmed."
 *   TODO(owner): faqs         — PDG page section 10. PART5/PART9: one per product.
 *
 * Also absent, and not even typed: PDG sections 3 (Key Benefits), 6 (Technical
 * Architecture) and 8 (Use Cases). §15.3's table names them; its interface does not.
 * Adding three more empty optionals would be shape without substance — the fields
 * arrive with the content.
 *
 * WHERE THIS CONTENT LIVES, per PART9 §Repository Principles: "This repository is
 * the public marketing website… It is NOT the codebase for Dairy360, Print360 or
 * Nexora. Each product lives in its own repository." Those repos are not present
 * here. The unblock is access to them — this is consolidation, not authorship.
 *
 * A FALSE LEAD, so nobody chases it twice: `PostgreSQL` and `Prisma` appear in
 * PART13 and INTEGRATION.md, which describe a FUTURE BACKEND FOR THIS WEBSITE, and
 * in a blog title whose premise §14.3.10 already flags as unconfirmed. Neither is a
 * claim about any product's stack.
 *
 * ═══ THE DASHBOARD SPECS ═══════════════════════════════════════════════════════
 *
 * Invented illustrative sample data, and that is sanctioned rather than tolerated:
 * §12.10 mandates code-built previews and rules that every figure in them is UI
 * sample data. Three enforcement rules apply and all three are honoured — obviously
 * illustrative values, an explicitly descriptive caption, and **no preview number may
 * ever surface in marketing copy**. A reviewer who finds one of these figures quoted
 * in a heading has found a bug.
 */
export const products: readonly Product[] = [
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
  // {
  //   slug: 'technova2026',
  //   name: 'Technova 2026',
  //   status: 'Available',
  //   summary: 'Offline-first thermal printing platform built for Android devices.',
  //   highlights: ['Offline-first', 'React Native', 'User Experience', 'Registration', 'OTP'],
  //   cta: { label: 'Explore Technova 2026', href: '/products/technova2026' },
  //   icon: Printer,
  //   dashboard: {
  //     frame: 'device',
  //     title: 'Technova 2026',
  //     topbar: { title: '', badge: { label: 'Offline', tone: 'warning' } },
  //     blocks: [
  //       {
  //         kind: 'stats',
  //         stats: [
  //           { label: 'Queued', value: '7' },
  //           { label: 'Synced', value: '128', delta: '+12', trend: 'up' },
  //         ],
  //       },
  //       {
  //         kind: 'table',
  //         columns: [{ label: 'Invoice' }, { label: 'Status' }, { label: 'Total', align: 'end' }],
  //         rows: [
  //           ['INV-2041', 'Queued', '₹1,240'],
  //           ['INV-2040', 'Printed', '₹880'],
  //           ['INV-2039', 'Synced', '₹2,150'],
  //         ],
  //       },
  //     ],
  //     caption:
  //       'Technova 2026 is a University level techical festival. It is a platform for students to showcase their technical skills and innovations. The festival includes various competitions, workshops, and exhibitions that provide a platform for students to learn, collaborate, and network with industry experts. All values are sample data.',
  //   },
  // },
  {
    slug: 'paradocent',
    name: 'ParaDocent',
    status: 'Available',
    summary: '',
    highlights: ['Offline-first', 'React Native', 'User Experience', 'Registration', 'OTP'],
    cta: { label: 'Explore ParaDocent', href: '/products/paradocent' },
    icon: Printer,
    dashboard: {
      frame: 'device',
      title: 'ParaDocent',
      topbar: { title: '', badge: { label: 'Offline', tone: 'warning' } },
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
        'Paradocent is team work to provide the online education platform for students. It is a platform for students to showcase their technical skills and innovations. The festival includes various competitions, workshops, and exhibitions that provide a platform for students to learn, collaborate, and network with industry experts. All values are sample data.',
    },
  },
  {
    slug: 'collegepaao',
    name: 'College Paao',
    status: 'Available',
    summary: '',
    highlights: ['Offline-first', 'React Native', 'User Experience', 'Registration', 'OTP'],
    cta: { label: 'Explore College Paao', href: '/products/collegepaao' },
    icon: Printer,
    dashboard: {
      frame: 'device',
      title: 'College Paao',
      topbar: { title: '', badge: { label: 'Offline', tone: 'warning' } },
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
        'College Paao is a counselling platform for students to find suitable colleges and courses according to their rank. All values are sample data.',
    },
  },
];

/**
 * A DERIVED VIEW, not a second array — `Product extends ProductSummary`, so the
 * records above already satisfy it structurally.
 *
 * Phase 3 shipped these as two hand-maintained arrays, which was a duplication
 * waiting to drift: a status changed in one and not the other would put the homepage
 * card and the product page in disagreement about the same product. One array, two
 * views, no drift.
 *
 * The annotation is what makes it a view rather than an alias: consumers of
 * `productSummaries` see only the listing fields, so a card cannot quietly start
 * depending on `overview` and break the day a product lacks one.
 */
export const productSummaries: readonly ProductSummary[] = products;

/** PART5 §Products, verbatim — the section terminator on the homepage. */
export const allProductsCta = { label: 'View all products', href: ROUTES.products } as const;
