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
        <Logo />

        {/* PART3 mandates the primary links; they are hidden below md and served by
            the drawer there — the SAME NavLinks component with a vertical
            orientation, never a second DOM tree (PART7: "Never render different
            trees on mount"). */}
        <nav aria-label="Primary" className="hidden md:block">
          <NavLinks items={nav.primary} />
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          <Button
            href={nav.cta.href}
            variant={nav.cta.variant ?? 'primary'}
            className="hidden md:inline-flex"
          >
            {nav.cta.label}
          </Button>

          <MobileDrawer items={nav.primary} cta={nav.cta} />
        </div>
      </div>
    </Container>
  );
}
