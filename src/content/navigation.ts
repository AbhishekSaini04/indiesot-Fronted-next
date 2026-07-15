import { ROUTES } from '@/constants/routes';
import type { Footer, FooterColumn, Navigation } from '@/types/navigation';

/**
 * Labels are copy and live here. Route paths are behaviour and live in
 * `@/constants/routes` — this file imports them rather than restating path strings,
 * so one typo cannot silently 404.
 */
export const navigation: Navigation = {
  primary: [
    { label: 'Products', href: ROUTES.products },
    { label: 'Services', href: ROUTES.services },
    { label: 'About', href: ROUTES.about },
    { label: 'Blog', href: ROUTES.blog },
    { label: 'Careers', href: ROUTES.careers },
  ],
  // PART5 (Navigation).
  cta: { label: 'Start a project', href: ROUTES.contact, variant: 'primary' },
};

/**
 * PART3 mandates a Legal column, but `/legal/privacy` and `/legal/terms` do not
 * exist until Phase 7. Rendering those links before then would ship 404s.
 *
 * The resolution is structural rather than a reorder: the footer is data-driven
 * from this file and renders a column ONLY when it has links. Phase 7 adds the
 * Legal entries here and the column appears — no component change, no dead link
 * ever rendered, zero rework.
 *
 * Columns are authored in Phase 2 alongside the shell. Empty in Phase 0.
 */
export const footerColumns: readonly FooterColumn[] = [];

/**
 * `copyrightHolder` is [OWNER INPUT REQUIRED] — it is the legal entity, which is
 * not necessarily the string "IndieSoft". Authored in Phase 2 with the shell.
 * See PROGRESS.md (OQ-5).
 */
export const footer: Footer | null = null;
