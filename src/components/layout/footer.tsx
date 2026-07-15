import Link from 'next/link';

import { FooterColumn } from '@/components/layout/footer-column';
import { Logo } from '@/components/layout/logo';
import { Container } from '@/components/ui/container';
import type { SocialLink } from '@/types/common';
import type { FooterColumn as FooterColumnData } from '@/types/navigation';

export interface FooterProps {
  readonly columns: readonly FooterColumnData[];
  readonly social: readonly SocialLink[];
  /**
   * The LEGAL ENTITY, which is not necessarily the brand string "IndieSoft".
   * [OWNER INPUT REQUIRED] — OQ-5.
   */
  readonly legalName: string;
  readonly foundedYear: number;
}

/**
 * PART3: "Four-column layout. Company / Products / Resources / Legal. Include
 * copyright." PART5 adds the bottom row: copyright, social links, optional theme
 * toggle. Server Component — no "use client" in this file or any of its children.
 *
 * FOUR columns, `/services` inside Company — settled as ADR-016, not decided here.
 * Rendered entirely from `content/navigation.ts`, which is what made that question
 * a content edit rather than a rework, and what lets the Legal column populate in
 * Phase 7 without touching a component.
 *
 * THE COPYRIGHT YEAR — §19.1, binding. `buildYear` is computed at MODULE SCOPE in a
 * Server Component, so it is evaluated once, at build, and baked into the HTML.
 * Nothing hydrates, so nothing can disagree — the class of hydration bug where the
 * server renders one year and the client another cannot occur here.
 *
 * Do NOT reach for `export const revalidate` to keep the year fresh. It is a
 * route-segment config: exported from `app/layout.tsx` — where this footer lives —
 * it applies ISR to EVERY route on the site, collides with PART6's "Static pages
 * where possible", and is outright incompatible with the `output: 'export'` that
 * PART6's self-hosted and Netlify targets require. Buying a correct year with
 * site-wide ISR is not a trade a footer gets to make. The year advances on the next
 * deploy; PART14's monthly content review catches the rollover.
 */
const buildYear = new Date().getFullYear();

export function Footer({ columns, social, legalName, foundedYear }: FooterProps) {
  return (
    <footer className="border-t border-line">
      <Container size="wide">
        <div className="py-16">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <Logo as="text" />
              <p className="mt-3 max-w-narrow text-small text-ink-muted">
                Software products and engineering, built to last.
              </p>
            </div>

            {/* A column with no links renders nothing — see footer-column.tsx. The
                grid is declared for four regardless, so Phase 7's Legal column drops
                into place without a layout change. */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {columns.map((column) => (
                <FooterColumn key={column.title} column={column} />
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
            <p className="text-caption text-ink-muted">
              © {foundedYear}–{buildYear} {legalName}. All rights reserved.
            </p>

            {/* Renders nothing while `social` is empty — the handles are
                [OWNER INPUT REQUIRED] (OQ-9) and an invented profile link is worse
                than no icon row. */}
            {social.length > 0 ? (
              <ul className="flex items-center gap-1">
                {social.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      // A social link leaves the site; the icon is decorative and
                      // the label is the only accessible name (A-8).
                      aria-label={link.label}
                      className="flex size-(--touch-target-min) items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-hover hover:text-ink"
                    >
                      <link.icon className="size-5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Container>
    </footer>
  );
}
