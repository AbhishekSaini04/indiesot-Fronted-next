import { Logo } from '@/components/layout/logo';
import { MobileDrawer } from '@/components/layout/mobile-drawer';
import { NavLinks } from '@/components/layout/nav-links';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import type { Navigation } from '@/types/navigation';

export interface NavbarProps {
  readonly nav: Navigation;
}

/**
 * PART4 (Navbar): sticky, accessible, keyboard navigation, mobile drawer, active
 * link, theme toggle, CTA button. All seven, and only `NavLinks`, `ThemeToggle` and
 * `MobileDrawer` are client.
 *
 * SERVER COMPONENT — and it stays one because the scroll read is CSS.
 *
 * §11.1's tree wraps this in a client `StickyHeader` that toggles a class on scroll,
 * with `Navbar` passed as `children` so the subtree stays server-rendered. That
 * component no longer exists: `site-header.tsx` does the same job with a CSS
 * scroll-driven animation and zero JavaScript (ADR-019). The children-slot pattern
 * is therefore not needed here — there is no client parent to keep this out of.
 *
 * The one rule that still binds: nothing in this file may import a Server Component
 * INTO a client component. `MobileDrawer` is a client leaf that receives plain data
 * (`items`, `cta`) — serialisable props, not elements. If it ever needs to render
 * server content, that content must arrive as `children`.
 *
 * The CTA is "Start a project" — sentence case, settled, and it comes from
 * `content/navigation.ts` rather than a literal here (MASTER_PROMPT: no hardcoded
 * strings in components).
 */
export function Navbar({ nav }: NavbarProps) {
  return (
    <Container size="wide">
      <div className="flex h-20 items-center justify-between gap-4">
        {/* The ONE `priority` mark on the page — it is the only one above the fold. */}
        <Logo priority />

        {/* PART3 mandates the primary links; they are hidden below md and served by
            the drawer there — the SAME NavLinks component with a vertical
            orientation, never a second DOM tree (PART7: "Never render different
            trees on mount"). */}
        <nav aria-label="Primary" className="hidden md:block">
          <NavLinks items={nav.primary} />
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/*
            ═══ THE WRAPPER IS THE FIX, AND IT IS NOT A WORKAROUND ═══════════════

            This was `<Button className="hidden md:inline-flex">`, and **the CTA was
            visible at every width** — so a 390px navbar showed the CTA *and* the
            hamburger at once, on every page of the site.

            ROOT CAUSE, measured in the compiled stylesheet rather than guessed:

                .hidden       at byte 18082
                .inline-flex  at byte 18126   <- later, therefore wins

            `Button` emits its own `inline-flex`; the call site passed `hidden`. Both
            are `display`, both at specificity 0,1,0, so the LATER RULE WINS — and
            Tailwind emits `.inline-flex` after `.hidden`. There is no
            tailwind-merge to arbitrate (ADR-003), and `cn()` only concatenates, so
            `className` here is ADDITIVE, NEVER AN OVERRIDE. The class attribute's
            order is irrelevant; only the stylesheet's is.

            This is exactly the failure `utils/cn.ts` predicts — "a caller passing
            `className='px-8'` to a Button whose variant sets `px-4` gets source-order
            roulette rather than the override they intended" — except it is not a
            roulette. It is deterministic: **`hidden` can never hide a `Button`.**

            The wrapper resolves it structurally. The `<span>` owns its own display
            with nothing competing (the same reason `<nav className="hidden md:block">`
            above has always worked), and `Button` keeps `inline-flex` unchallenged
            inside it. Two elements, one display decision each.

            NOT chosen, deliberately:
            - `!hidden` — wins by force and leaves the conflict in place for the next
              caller to rediscover.
            - a `hidden`/`responsive` prop on `Button` — a second visibility API on a
              shared primitive to serve one call site. ADR-003's own ruling on this
              shape: "the design-system answer to that is a `size` prop, not a merge
              library papering over an API violation." Composition is the answer here.

            No layout shift: a `display:none` span occupies nothing, so the row is
            [toggle][drawer] below md and [toggle][CTA][drawer] at md+ — identical to
            what the original code intended and never delivered.
          */}
          <span className="hidden md:inline-flex">
            <Button href={nav.cta.href} variant={nav.cta.variant ?? 'primary'}>
              {nav.cta.label}
            </Button>
          </span>

          {/*
            THE `children` SLOT IS LOAD-BEARING, not a styling convenience — it is the
            rule three paragraphs up, being obeyed.

            `MobileDrawer` is `'use client'`. `Logo` imports `SITE`, and `lib/site.ts`
            carries an explicit warning that reads like it was written for this line:
            "If SITE is ever imported by a 'use client' module, revisit this — the
            fallback would read `undefined` client-side." Importing `<Logo>` inside
            the drawer would pull `resolveSiteUrl()` into the browser bundle, where
            the server-only `VERCEL_URL` tier evaluates to undefined and a Preview
            deploy throws at runtime with NEXT_PUBLIC_SITE_URL unset.

            Passed as `children`, the mark is rendered on the server and arrives as an
            already-rendered element. The drawer stays a client leaf; `SITE` stays out
            of the client bundle.
          */}
          <MobileDrawer items={nav.primary} cta={nav.cta}>
            <Logo as="static" />
          </MobileDrawer>
        </div>
      </div>
    </Container>
  );
}
