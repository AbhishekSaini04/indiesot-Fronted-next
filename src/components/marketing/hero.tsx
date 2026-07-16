import type { CSSProperties, ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';
import type { CallToAction } from '@/types/common';
import { cn } from '@/utils/cn';

export interface HeroProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description: string;
  /** A status Badge on product heroes. Slot, not a variant. */
  readonly badge?: ReactNode;
  readonly primaryCta: CallToAction;
  readonly secondaryCta?: CallToAction;
  /** EcosystemVisualization on `/`, a DashboardPreview on a product page. */
  readonly visual?: ReactNode;
  readonly className?: string;
}

/**
 * PART4 (Hero): "Eyebrow, Heading, Description, CTAs, Product ecosystem visual."
 * Server Component. Reused by EIGHT routes.
 *
 * THE `badge` AND `visual` SLOTS EXIST TO PREVENT A SECOND HERO. §12.8 names
 * `ProductHero` / `CareerHero` / `BlogHero` as components that must not appear:
 * PDG's product hero (name + status badge + one-sentence value prop + 2 CTAs +
 * code-built preview) IS this component with both slots filled. Slots over
 * subclasses — PART8: "Prefer composition over inheritance."
 *
 * THE `<h1>` LIVES HERE AND THIS IS THE ONE SANCTIONED EXCEPTION TO A-3.
 * A-3 bans `<h1>` inside `components/` because the page must own it — the rule
 * exists to stop two H1s appearing when a component is reused within a page. Hero is
 * different in kind: it is rendered exactly once per route, at the top, and its
 * title IS the page's H1. Routing it through `Heading level={1}` would satisfy the
 * letter of the rule and change nothing about the outcome, while making the most
 * important element on the site harder to find. **The binding constraint is that no
 * route may render two Heroes** — that is a placement rule, like Breadcrumb's.
 *
 * THE ENTRANCE IS CSS, AND THIS IS THE KEYSTONE OF THE NO-FRAMER-MOTION RULING
 * (§22.3). The `<h1>` is the LCP element on `/` — there are no raster hero images
 * anywhere on this site, so the LCP element is text on essentially every route. Each
 * `.hero-item` is present in the SSR HTML at its final geometry; the browser paints
 * as soon as the font resolves and animates on the compositor before any JS is
 * parsed. LCP is measured on paint, not on animation-complete.
 *
 * A library hero renders `opacity: 0` in the server HTML and animates only after the
 * bundle downloads, parses and hydrates — on Lighthouse's mobile profile that is the
 * difference between ~1.0s and ~2.5–3.5s against PART6's LCP < 2.5s budget, and on a
 * hydration failure or with JS disabled it is a **blank page**. CSS is not the
 * compromise here; it is strictly better.
 */
export function Hero({
  eyebrow,
  title,
  description,
  badge,
  primaryCta,
  secondaryCta,
  visual,
  className,
}: HeroProps) {
  return (
    <Container className={cn('py-16 md:py-24', className)}>
      <div
        className={cn(
          'grid items-center gap-12',
          // Split layout only when there IS a visual — PART3 mandates a "Hero split
          // layout", but a half-empty grid is not a split, it is a gap.
          visual ? 'lg:grid-cols-2 lg:gap-16' : 'max-w-narrow',
        )}
      >
        <div>
          {/* `--i` drives the stagger; the CSS reads it. Index order is the DOM
              order, so the H1 is item 1 and paints first. */}
          {/* Wrapped rather than styled directly: `Eyebrow` declares no `style`
              prop, and unlike a hyphenated `aria-*` attribute TypeScript DOES reject
              that — which is the failure mode working for once. */}
          {eyebrow ? (
            <div className="hero-item" style={{ '--i': 0 } as CSSProperties}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          ) : null}

          {badge ? (
            <div className="hero-item mt-3" style={{ '--i': 0 } as CSSProperties}>
              {badge}
            </div>
          ) : null}

          <h1
            className="hero-item mt-4 text-display-l text-ink"
            style={{ '--i': 1 } as CSSProperties}
          >
            {title}
          </h1>

          <p
            className="hero-item mt-5 max-w-narrow text-body-lg text-ink-muted"
            style={{ '--i': 2 } as CSSProperties}
          >
            {description}
          </p>

          <div
            className="hero-item mt-8 flex flex-wrap items-center gap-3"
            style={{ '--i': 3 } as CSSProperties}
          >
            <Button href={primaryCta.href} variant={primaryCta.variant ?? 'primary'} size="lg">
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button
                href={secondaryCta.href}
                variant={secondaryCta.variant ?? 'secondary'}
                size="lg"
              >
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </div>

        {visual ? (
          <div className="hero-item" style={{ '--i': 4 } as CSSProperties}>
            {visual}
          </div>
        ) : null}
      </div>
    </Container>
  );
}
