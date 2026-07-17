'use client';

import { Check, Copy, Download, FileText, Printer, Share2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

export interface CertificateActionsProps {
  /** The absolute verification URL. Derived by the page via `verificationUrl()`. */
  readonly url: string;
  /** For the Web Share sheet's title. */
  readonly title: string;
  readonly className?: string;
}

/** How long the copy button shows its confirmed state before reverting. */
const COPY_FEEDBACK_MS = 2000;

/**
 * ═══ CLIENT COMPONENT — SLOT 9 OF 9 (§13.5). ADR-022. THE BUDGET IS NOW CLOSED. ══
 *
 * Every action here is a browser API with no declarative form: `navigator.clipboard`,
 * `navigator.share`, `window.print`. There is no `<form>` that copies to a clipboard.
 *
 * **This takes the last slot**, and that is a fact for the next person to plan around
 * rather than discover: §13.5's cap is 9, seven were spent, `certificate-viewer.tsx`
 * took the eighth. A tenth client component now requires either an ADR that raises the
 * cap or one of the existing nine to go. Recorded in PROGRESS.md, not just here.
 *
 * It is a LEAF: it receives two strings and renders buttons. No certificate record
 * crosses into the client bundle — the page passes `url` and `title`, both already on
 * screen. Passing the `Certificate` would serialize the whole record into the page
 * for no gain.
 *
 * ═══ PROGRESSIVE ENHANCEMENT IS NOT OPTIONAL ON THIS PAGE ═════════════════════
 *
 * Every button here is an ENHANCEMENT of something already possible: the URL is in
 * the address bar, Ctrl+P prints, the page is shareable by copying the address. If
 * this bundle never loads, a recruiter can still verify, read and print the
 * certificate — because the verification itself is server-rendered. That is the
 * property that made the lookup form a Server Component too.
 */
export function CertificateActions({ url, title, className }: CertificateActionsProps) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /**
   * `navigator.share` is read in an effect, NOT during render — H-10. It does not
   * exist on the server, so branching on it in render would make the server's markup
   * (no share button) and the client's first render disagree, which is a hydration
   * mismatch. Reading it after mount means both render the same tree and the button
   * appears in a second pass. It is an enhancement; arriving one frame late is free.
   */
  useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  // The timeout outlives the component if the reader navigates within 2s of copying.
  // Clearing it stops a setState on an unmounted component.
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const copyLink = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      /**
       * Swallowed deliberately. `writeText` rejects when the document is not focused
       * or the permission is denied — neither is an application error and neither has
       * a useful recovery. The button simply does not flip to "Copied", which is
       * honest: it did not copy. Surfacing a toast for a denied clipboard permission
       * would be noise on the one page that must feel calm.
       */
    }
  }, [url]);

  const share = useCallback(async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      // AbortError is the overwhelmingly common case: the reader opened the share
      // sheet and dismissed it. That is not a failure, so it is not reported.
    }
  }, [title, url]);

  /**
   * ═══ TWO PRINT MODES, ONE window.print() ══════════════════════════════════
   *
   * The brief asks for "Print Verification" and "Print Certificate" as separate
   * outputs. `window.print()` cannot be told what to print — so the mode is a
   * data-attribute on <body> that globals.css §14 reads, set immediately before and
   * cleared immediately after.
   *
   * The cleanup is in a `finally`, and it is the load-bearing line: `window.print()`
   * blocks until the print dialog is dismissed in most browsers, but if it throws —
   * or if a browser returns early — a body left in certificate-only mode would make
   * every SUBSEQUENT print on the page silently wrong, with no visible symptom on
   * screen. `finally` means the flag cannot survive this function.
   */
  const printAs = useCallback((mode: 'verification' | 'certificate') => {
    if (mode === 'certificate') document.body.dataset.printMode = 'certificate';

    try {
      window.print();
    } finally {
      delete document.body.dataset.printMode;
    }
  }, []);

  return (
    // `data-print-hide` — the controls are chrome. Printing a page that shows a
    // "Print" button is the tell of a page nobody tested on paper.
    <div data-print-hide className={cn('flex flex-wrap items-center gap-3', className)}>
      <Button variant="secondary" iconLeft={Printer} onClick={() => printAs('verification')}>
        Print verification
      </Button>

      <Button variant="secondary" iconLeft={FileText} onClick={() => printAs('certificate')}>
        Print certificate
      </Button>

      <Button
        variant="secondary"
        iconLeft={copied ? Check : Copy}
        onClick={copyLink}
        // The label IS the feedback. A visually-changing icon with a static name tells
        // a screen-reader user nothing happened; changing the accessible name is what
        // makes the confirmation real rather than decorative.
        aria-label={copied ? 'Verification link copied' : 'Copy verification link'}
      >
        {copied ? 'Copied' : 'Copy link'}
      </Button>

      {/* Rendered only where the Web Share API exists — a button that always throws is
          worse than no button. `canShare` is false until after mount, by design. */}
      {canShare ? (
        <Button variant="secondary" iconLeft={Share2} onClick={share}>
          Share
        </Button>
      ) : null}

      {/*
        DISABLED, and honestly so. The brief asks for the button now and the file
        later. `disabled` + `aria-describedby` pointing at a real, always-rendered
        explanation — not a `title` attribute, which never reaches a touch user and is
        unreliable for screen readers.

        A `<Button disabled>` is removed from the tab order, so its description would
        be unreachable by keyboard; the text below is visible to everyone instead. That
        is the accessible version of a tooltip and it costs one line.
      */}
      <Button variant="secondary" iconLeft={Download} disabled aria-describedby="download-pending">
        Download certificate
      </Button>

      <p id="download-pending" className="w-full text-caption text-ink-muted">
        Downloading the original PDF becomes available once certificate issuance moves to the
        IndieSoft backend. The certificate above can be printed or saved as PDF today.
      </p>
    </div>
  );
}
