import Image from 'next/image';
import Link from 'next/link';

import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/lib/site';
import { cn } from '@/utils/cn';

export interface LogoProps {
  /** The footer's mark is not a second link to a page you are already able to reach. */
  readonly as?: 'link' | 'static';
  /**
   * ABOVE-THE-FOLD ONLY — the navbar, and nothing else. `priority` preloads the asset
   * and sets `fetchpriority="high"`, which is a claim that this image blocks the
   * largest contentful paint. It is true in the header and false in the footer, and
   * marking both would spend the same budget twice to make neither faster (PART7).
   */
  readonly priority?: boolean;
  readonly className?: string;
}

/**
 * Server Component.
 *
 * THE OFFICIAL MARK — OQ-9 CLOSED (owner-supplied 2026-07-17). This file was always
 * the one place that would change when the assets arrived, and that promise held:
 * `navbar.tsx`, `footer.tsx` and the drawer render `<Logo />` exactly as before.
 *
 * The wordmark it replaced was never a stub. It was the honest output of having no
 * asset — PART3 says "Never distort, stretch, rotate, add shadows, or change colors",
 * and a mark we invented is not a logo to be protected. That reasoning expired the
 * moment a real file landed; it is preserved in git, not in a comment here.
 *
 * ═══ H-10 CAME BACK, EXACTLY WHERE THE OLD COMMENT SAID IT WOULD ═══════════════
 *
 * The previous version of this file closed with: "No hydration risk H-10 here: there
 * is no CSS-toggled SVG pair yet, so there is nothing to mismatch. That risk returns
 * with the real assets." It has returned, and it is answered the same way §11.1
 * always specified — **a CSS toggle, not a JS branch.**
 *
 * The tempting spelling is `useTheme()` from next-themes and two different trees.
 * That is H-10: `useTheme()` returns `undefined` on the server and on the first client
 * render, so the markup React hydrates cannot match the markup the server sent, and
 * the logo flickers or throws. `dark:` is a class the theme provider has already put
 * on `<html>` before first paint — the server and the client render ONE tree and CSS
 * decides how it looks. Nothing hydrates, so nothing can disagree.
 *
 * ═══ THE PLATE, AND WHY IT IS NOT A DESIGN FLOURISH ════════════════════════════
 *
 * The mark is a light-mode asset. Measured against the dark theme's `--bg`, its navy
 * is 1.50:1 and its near-black is 1.12:1 — invisible, not merely dim; only the gold
 * "SOFT" clears 3:1. So dark mode gives it back the white field it was drawn on.
 * See `--brand-plate` (globals.css §1) for the full reasoning and the owner ruling.
 *
 * `p-1` IS APPLIED IN BOTH THEMES while only the background is toggled. If padding
 * were `dark:` too, the mark's box would be 8px larger in dark than in light — the
 * navbar's `justify-between` would place everything to its right 8px over, and the
 * logo would visibly jump on every theme toggle. In light the padding is simply
 * transparent, and the geometry is identical in both.
 *
 * ═══ NO CLS ═══════════════════════════════════════════════════════════════════
 *
 * `width`/`height` are the asset's intrinsic 443×191 (from `BRAND`, verified against
 * the file by `npm run brand:verify`), so the box is reserved before the bytes land.
 * `h-8 w-auto` then sizes it: BOTH axes are set in CSS, which is what keeps the
 * aspect ratio and keeps `next/image` from warning that one was modified alone.
 */
export function Logo({ as = 'link', priority = false, className }: LogoProps) {
  const mark = (
    <span className={cn('inline-flex rounded-md p-1 dark:bg-brand-plate', className)}>
      <Image
        src={BRAND.logo.src}
        // A-8: the mark IS the link's accessible name in the navbar; there is no text
        // beside it to fall back on. Never `alt=""` here — a decorative logo inside a
        // link is a link with no name at all.
        alt={`${SITE.name} logo`}
        width={BRAND.logo.width}
        height={BRAND.logo.height}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        sizes="96px"
        className="h-8 w-auto"
      />
    </span>
  );

  if (as === 'static') return mark;

  return (
    <Link href={ROUTES.home} className="inline-flex items-center rounded-md">
      {mark}
      <span className="visually-hidden">— home</span>
    </Link>
  );
}
