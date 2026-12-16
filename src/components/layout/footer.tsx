import { FooterColumn } from '@/components/layout/footer-column';
import { Logo } from '@/components/layout/logo';
import { Container } from '@/components/ui/container';
import type { SocialLink } from '@/types/common';
import type { FooterColumn as FooterColumnData } from '@/types/navigation';

function SocialIcon({ label }: { readonly label: string }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'size-5',
    'aria-hidden': true as const,
  };

  if (label === 'Instagram')
    return (
      <svg {...common}>
        <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      </svg>
    );

  if (label === 'YouTube')
    return (
      <svg {...common}>
        <path d="M21 7.4a2.7 2.7 0 0 0-1.9-1.9C17.4 5 12 5 12 5s-5.4 0-7.1.5A2.7 2.7 0 0 0 3 7.4 28 28 0 0 0 2.5 12a28 28 0 0 0 .5 4.6 2.7 2.7 0 0 0 1.9 1.9C6.6 19 12 19 12 19s5.4 0 7.1-.5a2.7 2.7 0 0 0 1.9-1.9 28 28 0 0 0 .5-4.6 28 28 0 0 0-.5-4.6Z" />
        <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
      </svg>
    );

  if (label === 'X')
    return (
      <svg {...common}>
        <path
          d="M18.9 3H21l-6.9 7.9L22.2 21h-6.3L11 14.8 5.6 21H3.5l7.4-8.5L2.8 3h6.5l4.5 5.9L18.9 3Zm-1.1 16h1.2L8.1 4.9H6.8L17.8 19Z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );

  if (label === 'Threads')
    return (
      <svg {...common}>
        <path d="M12 21c-5.2 0-8.5-3.6-8.5-9s3.3-9 8.5-9c4.6 0 7.4 2.8 8.1 6.8" />
        <path d="M8 9.2c.8-1.5 2.1-2.3 4-2.3 3.7 0 5.8 2.8 5.8 6.4 0 3.4-1.7 5.3-4.6 5.3-2.2 0-3.7-1.2-3.7-3.1 0-1.8 1.4-2.9 3.8-2.9 2.3 0 4.4.9 6.1 2.5" />
      </svg>
    );

  return null;
}

export interface FooterProps {
  readonly columns: readonly FooterColumnData[];
  readonly social: readonly SocialLink[];
  /**
   * The LEGAL ENTITY, which is not necessarily the brand string "IndieSoft".
   * [OWNER INPUT REQUIRED] — OQ-5 (legal-name half still open).
   */
  readonly legalName: string;
  readonly foundedYear: number;
  /** Official contact — `SITE.email` / `SITE.phone` (OQ-5). `tel:` strips the spaces. */
  readonly email: string;
  readonly hrEmail?: string;
  readonly phone: string;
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

/**
 * `© 2026 IndieSoft` until `foundedYear` is configured — never `© 0–2026`.
 *
 * The earlier design rendered the unset sentinel deliberately, on the reasoning that
 * visibly-wrong beats plausibly-wrong. Owner ruling, and it is the better call:
 * **do not intentionally render invalid values.** The two options were never
 * "invalid" versus "a guess" — a single-year notice is a third thing, and it is
 * simply TRUE.
 *
 * `© 2026` asserts that this work is copyrighted in 2026, which is the actual year
 * of publication and needs no owner input to be correct. Only the RANGE needs
 * `foundedYear`, because only the range makes a claim about when the company began.
 * So the fallback is not a placeholder standing in for the real thing — it is a
 * narrower true statement, and it stops being narrower the moment the founding year
 * arrives.
 *
 * TODO(owner): set `SITE.foundedYear` and this becomes `© {founded}–{buildYear}`
 * automatically. See PROGRESS.md OQ-5. Tracked as config, not as a code change.
 *
 * `foundedYear < buildYear` rather than `!== 0`: a company founded this year would
 * otherwise render "© 2026–2026", which is not wrong so much as silly. Both
 * unconfigured (0) and founded-this-year collapse to the same single year, which is
 * the correct output for both.
 */
function copyrightYears(foundedYear: number): string {
  const hasRange = foundedYear > 0 && foundedYear < buildYear;
  return hasRange ? `${foundedYear}–${buildYear}` : `${buildYear}`;
}

export function Footer({
  columns,
  social,
  legalName,
  foundedYear,
  email,
  hrEmail,
  phone,
}: FooterProps) {
  return (
    <footer className="border-t border-line">
      <Container size="wide">
        <div className="py-16">
          <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              {/* No `priority`: the footer is below the fold on every route. */}
              <Logo as="static" />
              <p className="mt-3 max-w-narrow text-small text-ink-muted">
                Software development company in Sonipat, Haryana. Websites, apps, ERP and AI videos.
              </p>

              {/* The real contact channels (OQ-5), kept to the brand column so the
                  Company/Products/Resources link columns stay clean. `tel:` strips
                  the display spaces; both values come from `SITE`. */}
              <ul className="mt-4 flex flex-col">
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex min-h-(--touch-target-min) items-center text-small text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
                  >
                    {email}
                  </a>
                </li>
                {hrEmail ? (
                  <li>
                    <a
                      href={`mailto:${hrEmail}`}
                      className="inline-flex min-h-(--touch-target-min) items-center text-small text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
                    >
                      {hrEmail}
                    </a>
                  </li>
                ) : null}
                {phone ? (
                  <li>
                    <a
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="inline-flex min-h-(--touch-target-min) items-center text-small text-ink-muted underline underline-offset-4 transition-colors hover:text-ink"
                    >
                      {phone}
                    </a>
                  </li>
                ) : null}
              </ul>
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
              © {copyrightYears(foundedYear)} {legalName}. All rights reserved.
            </p>

            {/* Renders nothing while `social` is empty — the handles are
                [OWNER INPUT REQUIRED] (OQ-9) and an invented profile link is worse
                than no icon row. */}
            {social.length > 0 ? (
              <ul className="flex items-center gap-6">
                {social.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                      className="inline-flex size-(--touch-target-min) items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {link.icon ? (
                        <link.icon className="size-5" aria-hidden="true" />
                      ) : (
                        <SocialIcon label={link.label} />
                      )}
                      <span className="sr-only">{link.label}</span>
                    </a>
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
