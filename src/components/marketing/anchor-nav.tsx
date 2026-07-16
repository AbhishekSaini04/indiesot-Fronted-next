import { Container } from '@/components/ui/container';
import type { AnchorItem } from '@/types/marketing';

export interface AnchorNavProps {
  readonly items: readonly AnchorItem[];
}

/**
 * PART5 (Services Page): "Anchor navigation." FIGMA: "Sticky anchor navigation."
 * Server Component. Used by `/services` only.
 *
 * ZERO JAVASCRIPT, AND THAT IS THE WHOLE DESIGN (§12.4, §22 A-12). Plain
 * `<a href="#id">` + `scroll-margin-top` on the targets + `scroll-behavior: smooth`
 * on the root, which globals.css §5 already sets and §9 already disables under
 * `prefers-reduced-motion: reduce` — a documented vestibular trigger (A-14).
 * Stickiness is `position: sticky`. Every part of this is CSS, so `/services` ships
 * no route-specific client JS.
 *
 * THERE IS NO SCROLL-SPY AND NO ACTIVE-SECTION INDICATOR, and that is settled
 * (§21.1). Neither PART5 nor FIGMA asks for one; PART4's "Active link" is the
 * NAVBAR's and is pathname-based. An active indicator is the one feature here that
 * would need an IntersectionObserver, a client component and an entry in the client
 * budget — for a cue the six visible headings already give.
 *
 * ═══ THE HEIGHT IS LOAD-BEARING ARITHMETIC — DO NOT CHANGE IT ALONE ═════════════
 *
 * At `md:` and up this is a SECOND sticky bar under the 80px header (`Navbar` is
 * `h-20`; layout.tsx and globals.css §5 both name that 80px). `md:h-12` fixes it at
 * exactly 48px INCLUDING its border, because preflight sets `box-sizing: border-box`.
 * So the sticky stack is exactly 80 + 48 = 128px, which is why the six targets carry
 * `scroll-mt-32` (128px) via `AlternatingSections`' `anchorOffset="header-and-nav"`.
 *
 * Change `md:h-12` and every anchor lands with its heading under this bar. The two
 * numbers are coupled; the closed spacing scale has no step between 28 and 32, so
 * there is no slack to absorb a change here.
 *
 * §11.5 says only that `scroll-margin-top` "clears the sticky header" — it accounts
 * for the header and not for this nav, which is the bug that ruling would have
 * shipped. Recorded in PROGRESS.md rather than silently fixed.
 *
 * ═══ MOBILE RECOMPOSES RATHER THAN SHRINKS ══════════════════════════════════════
 *
 * Below `md` this is NOT sticky and the items WRAP. Six labels do not fit one row at
 * 320px: they wrap to three, and three 44px rows is a 132px bar pinned over a 568px
 * viewport — a quarter of the screen spent on navigation. PART3: "Never simply shrink
 * desktop layouts. Recompose layouts where needed." Static-and-wrapped IS the
 * recomposition, and it is why `anchorOffset` resolves to `scroll-mt-20` (the header
 * alone) below `md` and `scroll-mt-32` above it.
 *
 * The alternative — one row with `overflow-x: auto` — was rejected on focus, not on
 * taste. A horizontal scroll container computes `overflow-y` to `auto` as well, which
 * clips the 2px-offset focus ring globals.css §5 owns, on a nav whose entire purpose
 * is keyboard-reachable jump links. Wrapping needs no scroll container at all.
 *
 * `aria-label="On this page"` is hardcoded on the same grounds as `Breadcrumb`'s
 * "Breadcrumb" and `Navbar`'s "Primary": it names the landmark's role in the page
 * rather than saying anything about services, so it is structure, not copy.
 */
export function AnchorNav({ items }: AnchorNavProps) {
  // A nav with nothing to jump to is a border and a gap. The six groups are static
  // today, but they arrive through the content layer and `serviceGroups` is already
  // proof that a services array can be empty.
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="On this page"
      className="z-20 border-b border-line bg-bg md:sticky md:top-20 md:h-12"
    >
      <Container className="md:flex md:h-full md:items-center">
        <ul className="flex flex-wrap md:flex-nowrap">
          {items.map((item) => (
            <li key={item.id}>
              {/* A plain <a>, never next/link: `#id` is a same-document fragment, and
                  routing it through the client router would make this the one thing
                  on the page that needs JavaScript to do what the browser does. */}
              <a
                href={`#${item.id}`}
                className="flex h-(--touch-target-min) items-center whitespace-nowrap rounded-md px-4 text-small text-ink-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
