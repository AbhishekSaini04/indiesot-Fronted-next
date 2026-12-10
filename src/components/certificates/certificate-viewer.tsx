'use client';

import { Maximize2, Minus, Plus, RotateCcw, X } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import { IconButton } from '@/components/ui/icon-button';
import { cn } from '@/utils/cn';

export interface CertificateViewerProps {
  /** Route-relative path to the artwork. NEVER the blank template on a verification page. */
  readonly src: string;
  /** Intrinsic dimensions — reserve the box before the bytes land (PART7: no CLS). */
  readonly width: number;
  readonly height: number;
  /**
   * REQUIRED. The certificate is the page's centrepiece, not decoration, so `alt=""`
   * is never right here — a screen-reader user would reach the most important element
   * on the page and be told nothing is there. The caller composes it from the record
   * because only the caller knows whose certificate this is.
   */
  readonly alt: string;
  readonly className?: string;
}

/** 1× is the fitted size. The ceiling is 3× — past that a 96 DPI master is mush. */
const ZOOM_STEPS = [1, 1.5, 2, 3] as const;

/**
 * ═══ CLIENT COMPONENT — SLOT 8 OF 9 (§13.5). ADR-021. ════════════════════════
 *
 * §13.5: "9 client components. Hard cap. Any addition requires an ADR." Seven are
 * used. This takes the eighth and `certificate-actions.tsx` takes the ninth, which
 * closes the budget — recorded, not slipped in. The justification is the one the cap
 * exists to demand: **zoom and fullscreen have no non-JS expression.**
 *
 * The alternatives were considered and are worse, not merely different:
 * - A `:target` CSS lightbox opens a fullscreen layer with zero JS, and cannot zoom,
 *   cannot trap focus, and puts a history entry behind every open/close.
 * - `<details>` cannot express a modal.
 * - CSS `:hover` scale is not zoom — it is unusable on touch and uncontrollable.
 *
 * A recruiter's actual job on this page is to READ THE SMALL PRINT on a scanned
 * credential. Zoom is the feature, not a flourish.
 *
 * ═══ NATIVE `<dialog>` + showModal(), THE DRAWER'S PATTERN VERBATIM ═══════════
 *
 * §20.1 settled this once and the reasoning transfers exactly: `showModal()` gives
 * the focus trap, Escape-to-close, background inertness via the top layer, focus
 * restoration to the invoking element, and `::backdrop` — every one a thing PART7
 * says to prefer natively and PART9 says not to rebuild.
 *
 * H-11, the same as the drawer: the `<dialog>` is in the tree AT ALL TIMES.
 * `showModal()`/`close()` are called from event handlers only, NEVER during render —
 * calling them in render is a DOM mutation during the render phase.
 *
 * And the same subtlety: `<dialog open>` as a React prop opens a NON-modal dialog with
 * no focus trap and no backdrop. It is the single most common way this element is got
 * wrong. `open` state here mirrors the dialog; it never drives it.
 *
 * ═══ THE IMAGE IS NEVER TOUCHED ══════════════════════════════════════════════
 *
 * PART3: "Never distort, stretch, rotate, add shadows, or change colors." Zoom is a
 * `transform: scale` on a wrapper; the shadow and radius are on the FRAME around the
 * artwork, never on the artwork. `object-contain` + intrinsic width/height means the
 * aspect ratio is preserved by construction — the owner's design renders exactly as
 * supplied, at every zoom level and in both themes.
 */
export function CertificateViewer({ src, width, height, alt, className }: CertificateViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);

  const openViewer = useCallback(() => {
    dialogRef.current?.showModal();
    setOpen(true);
  }, []);

  const closeViewer = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // `close` fires for EVERY close path — the button, Escape, a form method="dialog".
  // Listening to it is what keeps `open` truthful when the platform closes the dialog
  // without asking. Escape is the path that would otherwise desync silently.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      setOpen(false);
      // Reset zoom on close: reopening at 3× would drop the reader into a corner of
      // the artwork with no indication of why.
      setZoomIndex(0);
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  // Body scroll lock — the top layer does not stop the page behind from scrolling.
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const zoom = ZOOM_STEPS[zoomIndex] ?? 1;
  const canZoomIn = zoomIndex < ZOOM_STEPS.length - 1;
  const canZoomOut = zoomIndex > 0;

  return (
    <>
      {/*
        `data-print-certificate` is the hook globals.css §14 uses for "Print
        Certificate" — the mode that prints the artwork alone. The attribute lives on
        the figure so the print rule can un-hide this subtree and nothing else.
      */}
      <figure data-print-certificate className={cn('m-0', className)}>
        <button
          type="button"
          onClick={openViewer}
          // The accessible name says what the control DOES, not what it shows — the
          // <figcaption>/alt already say that. "Certificate" alone would announce as
          // a button called "certificate", which is a noun, not an action.
          aria-label="Open certificate at full size"
          className={cn(
            'group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface',
            'shadow-md transition-shadow duration-(--duration-normal) ease-out hover:shadow-lg',
          )}
        >
          <Image
            src={src}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
            // Below the fold on the hub and the LCP candidate on a certificate page —
            // but a certificate page has a text banner above it that paints first, so
            // this is never the LCP element. No `priority`: PART7's rule is that
            // priority is a claim, and this one would be false.
            sizes="(min-width: 1024px) 840px, 94vw"
            className="h-auto w-full"
          />
        </button>

        {/*
          `data-print-hide` — the hint is chrome, not the document. It also carries
          `aria-hidden` because the button above already announces the same affordance;
          this line is a visual cue for sighted mouse users only.
        */}
        <figcaption
          data-print-hide
          aria-hidden="true"
          className="mt-3 flex items-center justify-center gap-2 text-caption text-ink-muted"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
          Select the certificate to enlarge
        </figcaption>
      </figure>

      <dialog
        ref={dialogRef}
        aria-label="Certificate full size view"
        onClick={(event) => {
          // A click landing on the <dialog> itself is a click on the backdrop; the
          // panel's children are what stop propagation by being the target.
          if (event.target === dialogRef.current) closeViewer();
        }}
        className={cn('max-h-dvh max-w-dvw bg-transparent p-0 backdrop:bg-ink/80', 'h-dvh w-dvw')}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-end gap-2 p-4">
            <IconButton
              icon={Minus}
              label="Zoom out"
              variant="secondary"
              disabled={!canZoomOut}
              onClick={() => setZoomIndex((index) => Math.max(0, index - 1))}
            />
            <IconButton
              icon={Plus}
              label="Zoom in"
              variant="secondary"
              disabled={!canZoomIn}
              onClick={() => setZoomIndex((index) => Math.min(ZOOM_STEPS.length - 1, index + 1))}
            />
            <IconButton
              icon={RotateCcw}
              label="Reset zoom"
              variant="secondary"
              disabled={!canZoomOut}
              onClick={() => setZoomIndex(0)}
            />
            <IconButton icon={X} label="Close" variant="secondary" onClick={closeViewer} />
          </div>

          {/*
            ═══ WIDTH, NOT `transform: scale` — AND IT IS NOT ANIMATED ═══════════

            The wrapper's WIDTH grows with the zoom level. `transform: scale` was the
            obvious choice and is wrong here: a transform does not affect layout, so
            the scroll container would never learn the content got bigger and there
            would be nothing to scroll — zooming past the viewport would just clip the
            certificate. Growing the box is what gives the reader somewhere to pan to.

            It is NOT transitioned, and that is deliberate rather than an omission.
            PART7: "Animate opacity/transform only. Never animate layout." Width is
            layout. An earlier version transitioned it, which was a real violation
            dressed up as polish — and instant zoom is the better behaviour anyway: a
            zoom control should respond, not ease. The rule and the UX agree.

            `tabIndex={0}` + `role="group"` + a label: a scrollable region must be
            keyboard-reachable, or a reader who zooms to 3× can pan with a mouse and is
            stuck at the top-left with a keyboard. Browsers make overflow containers
            focusable inconsistently — Firefox does, others vary — so it is declared
            rather than inherited from a heuristic. This is the one control on the page
            whose absence would make zoom useless to exactly the users who need it.
          */}
          <div
            tabIndex={0}
            role="group"
            aria-label="Certificate — scrollable when zoomed"
            className="flex-1 overflow-auto p-4"
          >
            <div style={{ width: `${zoom * 100}%` }} className="mx-auto">
              <Image
                src={src}
                width={width}
                height={height}
                alt={alt}
                loading="lazy"
                className="h-auto w-full rounded-lg"
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
