'use client';

import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { NavLinks } from '@/components/layout/nav-links';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import type { CallToAction } from '@/types/common';
import type { NavLink } from '@/types/navigation';

export interface MobileDrawerProps {
  readonly items: readonly NavLink[];
  readonly cta: CallToAction;
}

/**
 * A module constant, not `useId()`. There is exactly ONE drawer in the document —
 * it lives in the root layout — so a generated id would buy uniqueness against a
 * collision that cannot occur, and `aria-controls` needs a value the trigger and
 * the dialog both agree on.
 */
const DRAWER_ID = 'mobile-drawer';

/**
 * PART3: "Mobile: Accessible drawer." PART10: "Focus trap / Escape closes drawer."
 * Client slot 5 of 9 (§13.2). Leaf.
 *
 * NATIVE `<dialog>` + `showModal()` — settled by §20.1, not chosen here.
 *
 * WHAT THE PLATFORM GIVES US, AND WHY THERE IS NO `use-focus-trap`:
 * `showModal()` provides the focus trap, Escape-to-close (`cancel` → `close`),
 * background inertness via the top layer, focus restoration to the invoking
 * element, and `::backdrop`. Every one is a thing PART7 says to prefer natively and
 * PART9 says not to rebuild. The alternative is ~60 lines of Tab interception,
 * sentinel management and `activeElement` bookkeeping that has to be *right* — and
 * A-16's whole point is that nothing automated will tell us when it isn't. The hook
 * inventory stays at three.
 *
 * WHAT THE PLATFORM DOES NOT GIVE US, so this component owns it:
 * - **Body scroll lock.** The top layer does not stop the page behind from
 *   scrolling. `overflow: hidden` on `<body>` while open.
 * - Style reset and the enter/exit transition — both in globals.css §10.
 *
 * H-11: the `<dialog>` is rendered in the tree AT ALL TIMES. `showModal()`/`close()`
 * are called from event handlers only, never during render — calling them in render
 * is a DOM mutation during the render phase and React will not forgive it.
 *
 * The `open` state mirrors the dialog rather than driving it: `<dialog open>` as a
 * React prop does NOT open a modal dialog (it opens a non-modal one, with no focus
 * trap and no backdrop — the single most common way this element is got wrong).
 * The imperative call is the only one that produces modal behaviour, so state here
 * exists to drive the trigger's `aria-expanded`, not the element.
 */
export function MobileDrawer({ items, cta }: MobileDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const openDrawer = useCallback(() => {
    dialogRef.current?.showModal();
    setOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // `close` fires for EVERY close path — our button, Escape, form method="dialog".
  // Listening to it rather than setting state in each handler is what keeps `open`
  // truthful when the platform closes the dialog without asking us. Escape is the
  // path that would otherwise desync and leave aria-expanded lying.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => setOpen(false);
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  // Body scroll lock — the one thing the top layer does not do for us.
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      {/*
        The three disclosure attributes are what make this a menu button rather than
        an unlabelled icon. They only reach the DOM because `IconButton` DECLARES
        them — TypeScript does not type-check hyphenated JSX attributes, so passing
        an attribute a component never declared compiles, lints, builds, and is
        silently dropped. That shipped once already; see icon-button.tsx.
      */}
      <IconButton
        icon={Menu}
        label="Open menu"
        variant="ghost"
        onClick={openDrawer}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={DRAWER_ID}
      />

      <dialog
        id={DRAWER_ID}
        ref={dialogRef}
        className="drawer"
        aria-labelledby="drawer-title"
        // A click landing on the <dialog> itself is a click on the backdrop — the
        // panel's own children are what stop propagation by simply being the target.
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDrawer();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line p-4">
            <h2 id="drawer-title" className="text-h4 text-ink">
              Menu
            </h2>
            <IconButton icon={X} label="Close menu" variant="ghost" onClick={closeDrawer} />
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-4">
            {/* Closing on navigate is not cosmetic: Next's client-side navigation
                does not unmount the layout, so the drawer would stay open over the
                new page with focus still trapped inside it. */}
            <NavLinks items={items} orientation="vertical" onNavigate={closeDrawer} />
          </nav>

          <div className="border-t border-line p-4">
            <Button href={cta.href} variant={cta.variant ?? 'primary'} className="w-full">
              {cta.label}
            </Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
