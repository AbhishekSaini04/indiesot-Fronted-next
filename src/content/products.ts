import {
  Cpu,
  Factory,
  GraduationCap,
  Landmark,
  Map,
  MessageCircle,
  Music,
  Printer,
  School,
  Smartphone,
  Users,
  Wallet,
} from 'lucide-react';

import { ROUTES } from '@/constants/routes';
import type { Product, ProductSummary } from '@/types/product';

/**
 * EVERYTHING WE HAVE BUILT. Source: the owner's resume (12 Nov 2026) and the live
 * sites themselves. `group: 'product'` is our own software; `'project'` is a website
 * or app built for an event, a hackathon, or as a standalone project.
 *
 * Screenshots in /public/work were captured from the live sites on 12 Nov 2026.
 * `role` is set where we did part of a project, so the page never over-claims.
 */
export const products: readonly Product[] = [
  {
    slug: 'dairy360',
    name: 'Dairy360',
    seoTitle: 'Dairy360: Dairy ERP & Milk Collection Software',
    group: 'product',
    status: 'Available',
    summary:
      'Multi-tenant dairy ERP for milk collection, billing, inventory, accounting and payments.',
    highlights: [
      'Milk collection billing',
      'SNF/FAT analytics',
      'Inventory and supply chain',
      'Customer records',
      'Accounting',
      'Payments',
    ],
    problem:
      'Dairies record milk collection, farmer payments and stock in registers and Excel. At every shift that is slow, and every mistake costs a farmer or the dairy money.',
    built: [
      'Milk collection billing, inventory, supply chain and customer records in one system for dairies.',
      'Deployed on our own VPS, with Redis and BullMQ running background jobs and queues.',
      'REST APIs tuned for real-time transactions and fast queries.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Redis', 'BullMQ', 'VPS'],
    period: 'June 2026 – August 2026',
    liveUrl: 'https://dairy360.online',
    screenshots: { desktop: '/work/dairy360-desktop.webp', mobile: '/work/dairy360-mobile.webp' },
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
    slug: 'split360',
    name: 'Split360',
    seoTitle: 'Split360: Expense Tracker & Bill Splitting App for India',
    group: 'product',
    status: 'Available',
    summary:
      'Track your daily spending, split bills with friends and settle up over UPI. Free, with no ads.',
    highlights: [
      'Daily expense tracking',
      'Group and one-on-one splits',
      'Trip pool',
      'UPI settle-up',
      'Voice entry',
      'WhatsApp reminders',
    ],
    problem:
      'After a trip or a month with flatmates, nobody remembers who paid for what. The hisaab lives in a WhatsApp chat or a notebook, and settling it means an awkward evening with a calculator.',
    built: [
      'A website that installs like an app (PWA), with light and dark mode, plus an Android app on Google Play built from the same code with Capacitor.',
      'Splits equally, by exact amounts, by percentage or by shares, with more than one payer, and works out the fewest payments to settle a group.',
      'A trip pool: everyone puts money with one person up front, and only the difference is settled at the end.',
      'Add an expense by voice, for example “Expense 200 for lunch, paid by UPI”.',
      'Node.js and Express API on PostgreSQL and Redis, with push notifications and a separate admin panel.',
    ],
    tech: ['React', 'Vite', 'PWA', 'Capacitor', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'FCM'],
    period: 'November 2026',
    liveUrl: 'https://split360.indiesoft.in',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=in.indiesoft.split360',
    screenshots: { mobile: '/work/split360-mobile.webp' },
    gallery: [
      {
        src: '/work/split360/01-home.webp',
        alt: 'Split360 home screen with total balance, what you are owed and this month’s spending',
      },
      {
        src: '/work/split360/02-pool.webp',
        alt: 'A Goa trip group with a shared pool showing money collected, spent and paid extra',
      },
      {
        src: '/work/split360/03-balances.webp',
        alt: 'Group balances showing who pays whom, with reminder and record buttons',
      },
      {
        src: '/work/split360/04-spending.webp',
        alt: 'Monthly spending total with a breakdown by category',
      },
      {
        src: '/work/split360/05-group-list.webp',
        alt: 'List of group expenses and pool contributions with who paid and who lent',
      },
      {
        src: '/work/split360/06-spending-list.webp',
        alt: 'Personal expenses grouped by day, each with payment method and category',
      },
    ],
    cta: { label: 'Explore Split360', href: '/products/split360' },
    icon: Wallet,
  },
  {
    slug: 'print360',
    name: 'Print360',
    seoTitle: 'Print360: Offline Billing App with Thermal Printing',
    group: 'product',
    status: 'Available',
    summary: 'Offline-first thermal printing and billing app for Android devices.',
    highlights: ['Offline-first', 'Bluetooth printing', 'QR codes', 'Invoices'],
    problem:
      'Shops and field staff need to print a bill in seconds on a Bluetooth thermal printer, even when there is no internet.',
    tech: ['React Native', 'Bluetooth', 'Offline storage'],
    screenshots: { mobile: '/work/print360-mobile.webp' },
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
    slug: 'gsm360',
    name: 'GSM360',
    seoTitle: 'GSM360: Mobile Repair Shop & Inventory Software',
    group: 'product',
    status: 'In Development',
    summary:
      'ERP for mobile repair shops and dealers: service tracking, inventory and customer repairs.',
    highlights: ['Repair job tracking', 'Inventory', 'Customer repairs', 'Daily shop accounts'],
    problem:
      'Mobile repair shops juggle job cards, IMEI-wise stock and customer pickups across notebooks and WhatsApp, and lose track of repairs and money.',
    built: [
      'Web-based ERP that automates service tracking, inventory and customer repairs for mobile shops.',
      'Redis and BullMQ for background tasks, job queues and asynchronous operations.',
      'REST APIs and data models in Node.js and Express for daily shop transactions.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Redis', 'BullMQ'],
    period: 'September 2026 – present',
    liveUrl: 'https://app.gsm360.in',
    liveNote: 'In development. The live app currently shows the sign-in screen.',
    cta: { label: 'Explore GSM360', href: '/products/gsm360' },
    icon: Smartphone,
  },
  {
    slug: 'rhythm-dcrust',
    name: "Rhythm '26 (Samanvay)",
    group: 'project',
    status: 'Live',
    summary:
      'Official website of Rhythm, the annual cultural fest of DCRUST Murthal: events, schedules and registrations.',
    highlights: ['Event registration', 'Schedules', 'Gallery', 'Student participation'],
    problem:
      'A university cultural fest needs one place where thousands of students can find events, check the schedule and register, and it has to stay fast on festival day.',
    built: [
      'Official festival portal for event registration, schedules and student participation.',
      'Built on Next.js with server-side rendering, so pages load quickly for thousands of students.',
    ],
    tech: ['Next.js', 'REST APIs'],
    period: 'October 2026',
    liveUrl: 'https://rhythmdcrust.in',
    screenshots: { desktop: '/work/rhythm-desktop.webp', mobile: '/work/rhythm-mobile.webp' },
    cta: { label: "See Rhythm '26", href: '/products/rhythm-dcrust' },
    icon: Music,
  },
  {
    slug: 'rhythm-25',
    name: "Rhythm '25",
    group: 'project',
    status: 'Live',
    summary:
      "Website for the 2025 edition of Rhythm, DCRUST Murthal's cultural fest: events, schedule, registration, gallery and sponsors.",
    highlights: ['Event listings', 'Schedule', 'Registration', 'Gallery', 'Sponsors', 'Countdown'],
    role: 'Co-coordinator, web development committee',
    problem:
      'The 2025 edition of the fest needed a website for events, the schedule, registrations, the gallery and sponsors, ready before the fest dates.',
    built: [
      'Festival website with events, schedule, registration, gallery, directions and sponsors.',
      'Built on Next.js and deployed on Vercel.',
    ],
    tech: ['Next.js', 'Vercel'],
    period: 'November 2025',
    liveUrl: 'https://rhythm-dcrust.vercel.app',
    screenshots: { desktop: '/work/rhythm25-desktop.webp', mobile: '/work/rhythm25-mobile.webp' },
    cta: { label: "See Rhythm '25", href: '/products/rhythm-25' },
    icon: Music,
  },
  {
    slug: 'technova-26',
    name: "Technova '26",
    group: 'project',
    status: 'Live',
    summary:
      'Website of Technova, the annual technical fest of DCRUST Murthal, with registrations, events and contest submissions.',
    highlights: ['User registration', 'Event tracking', 'Contest submissions'],
    role: 'Backend and REST APIs',
    problem:
      'A university tech fest has a short, busy registration window. Registrations and contest submissions must not fail under load.',
    built: [
      'Designed and built the backend and REST APIs for the festival portal.',
      'API endpoints for user registration, event tracking and contest submissions.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    period: 'February 2026 – March 2026',
    liveUrl: 'https://technovadcrust.org',
    githubUrl: 'https://github.com/AbhishekSaini04/technova26--backend',
    screenshots: { desktop: '/work/technova-desktop.webp', mobile: '/work/technova-mobile.webp' },
    cta: { label: "See Technova '26", href: '/products/technova-26' },
    icon: Cpu,
  },
  {
    slug: 'paradocent',
    name: 'ParadoCent',
    group: 'project',
    status: 'Live',
    summary:
      'Career counselling platform with programs, universities and a lead form for expert counselling.',
    highlights: ['Program listings', 'Universities', 'Counselling enquiries', 'Responsive UI'],
    problem:
      'Students looking for career guidance need to see programs and universities clearly, and reach a counsellor without friction.',
    built: [
      'Responsive full-stack web application with REST API integration.',
      'Component-based interface for programs, universities and counselling enquiries.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    period: 'June 2026',
    liveUrl: 'https://paradocent.vercel.app',
    screenshots: {
      desktop: '/work/paradocent-desktop.webp',
      mobile: '/work/paradocent-mobile.webp',
    },
    cta: { label: 'See ParadoCent', href: '/products/paradocent' },
    icon: GraduationCap,
  },
  {
    slug: 'schemme',
    name: 'SchemMe',
    group: 'project',
    status: 'Live',
    summary:
      'Finds government schemes a citizen is eligible for, based on their details. Built at a hackathon.',
    highlights: ['Eligibility matching', 'Scheme categories', 'Personalised results'],
    role: 'Backend, built with team TeamPrime',
    problem:
      'Many citizens never claim the government schemes they qualify for, because finding the right scheme is hard.',
    built: [
      'Scheme recommendation platform that matches citizens to government schemes by eligibility.',
      'Node.js and Express APIs, with Python scripts for rule-based matching and demographic filtering.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Python'],
    period: 'April 2026',
    liveUrl: 'https://schemme-teamprime.netlify.app',
    githubUrl: 'https://github.com/AbhishekSaini04/SchemMe-Backend-TeamPrime',
    screenshots: { desktop: '/work/schemme-desktop.webp', mobile: '/work/schemme-mobile.webp' },
    cta: { label: 'See SchemMe', href: '/products/schemme' },
    icon: Landmark,
  },
  {
    slug: 'college-paao',
    name: 'College Paao',
    group: 'project',
    status: 'Live',
    summary: 'Counselling website that helps students explore colleges and admission options.',
    highlights: ['College discovery', 'Admission guidance', 'Programs', 'FAQ'],
    problem:
      'Students choosing a college need their options and admission guidance in one clear place.',
    built: [
      'Counselling platform for prospective students to explore colleges and admission insights.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    period: 'September 2024 – October 2024',
    liveUrl: 'https://collegepaao.netlify.app',
    githubUrl: 'https://github.com/AbhishekSaini04/College-Paao',
    screenshots: {
      desktop: '/work/collegepaao-desktop.webp',
      mobile: '/work/collegepaao-mobile.webp',
    },
    cta: { label: 'See College Paao', href: '/products/college-paao' },
    icon: School,
  },
  {
    slug: 'chatters',
    name: 'Chatters',
    group: 'project',
    status: 'Live',
    summary: 'Social media web app with sign-up, posts and interactive feeds.',
    highlights: ['Authentication', 'Posts', 'User feeds'],
    problem: 'A complete social app: sign-up, posts and a live feed, built end to end.',
    built: [
      'Full-stack social network with user authentication, post creation and interactive feeds.',
    ],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    period: 'February 2024 – July 2024',
    liveUrl: 'https://chatters-lhfj.onrender.com/home',
    liveNote: 'Hosted on a free server, so it may take a minute to wake up.',
    githubUrl: 'https://github.com/AbhishekSaini04/Chatters-Project',
    cta: { label: 'See Chatters', href: '/products/chatters' },
    icon: MessageCircle,
  },
  {
    slug: 'usa-explorex',
    name: 'USAExploreX',
    group: 'project',
    status: 'Archived',
    summary: 'Interactive web app for exploring travel destinations and locations.',
    highlights: ['Location explorer', 'Responsive design'],
    problem: 'Travellers want an interactive way to explore destinations before they plan a trip.',
    built: ['Interactive travel and location explorer with a responsive front end.'],
    tech: ['MongoDB', 'Express', 'React', 'Node.js'],
    period: 'July 2025 – September 2025',
    githubUrl: 'https://github.com/AbhishekSaini04/usa-explorex',
    cta: { label: 'See USAExploreX', href: '/products/usa-explorex' },
    icon: Map,
  },
  {
    slug: 'student-management-system',
    name: 'Student Management System',
    group: 'project',
    status: 'Archived',
    summary: 'Web system for managing student records, enrolment and academic profiles.',
    highlights: ['Student records', 'Enrolment', 'Academic profiles'],
    problem:
      'Institutes keeping student records on paper need one place for enrolment details and academic profiles.',
    built: ['Manages student records, enrolment details and academic profiles.'],
    tech: ['PHP', 'MySQL'],
    period: 'April 2024 – July 2024',
    githubUrl: 'https://github.com/AbhishekSaini04/Student-Management-Systum',
    cta: { label: 'See the project', href: '/products/student-management-system' },
    icon: Users,
  },
];

export const productSummaries: readonly ProductSummary[] = products;

export const ownProducts = products.filter((product) => product.group === 'product');
export const projects = products.filter((product) => product.group === 'project');

export const allProductsCta = { label: 'View all work', href: ROUTES.products } as const;
