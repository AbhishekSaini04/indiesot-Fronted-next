'use client';

import { useEffect, useState } from 'react';

export interface VerifiedOnProps {
  /** Shown until the client clock is read. Never a fabricated time. */
  readonly fallback?: string;
}

/**
 * ═══ CLIENT COMPONENT #10 — ADR-023. THIS RAISES THE §13.5 CAP FROM 9 TO 10. ══
 *
 * §13.5: "9 client components. Hard cap. Any addition requires an ADR." Nine were
 * spent (`certificate-viewer` took 8, `certificate-actions` took 9). This is the
 * tenth and it is the first thing on this site to move the cap, so the argument had
 * better be good. It is three sentences long:
 *
 * **The current time cannot be server-rendered.** This page is static
 * (`dynamicParams = false`), so anything a Server Component renders is BUILD time,
 * frozen. There is no CSS expression of "now". The choice is a client read or no
 * timestamp at all.
 *
 * **The timestamp's value is on the printout, not the screen.** On screen it is
 * redundant — the reader has a clock. But a recruiter PRINTS a verification and files
 * it, and the file needs to record *when the check was made*. "Verified on 17 July
 * 2026, 15:42" on a filed page is the whole point; six months later it is the
 * difference between evidence and a screenshot. `certificate-actions.tsx` ships two
 * print buttons precisely because this page is meant to leave the browser.
 *
 * **Nothing else on the page has this shape.** The other nine client components are
 * interactive controls. This is the only one that exists because a value is
 * unknowable at build. Growing the cap for interaction would be a smell; growing it
 * for "the server cannot know the answer" is the cap working as intended.
 *
 * ═══ WHAT THIS DOES AND DOES NOT CLAIM ════════════════════════════════════════
 *
 * It says: **you viewed this verification at this time.** True, by construction — it
 * is read from the reader's own clock at the moment they read it.
 *
 * It does NOT say the registry was queried live at that instant. It cannot: the page
 * is a static artifact of the registry as it stood at build. That distinction is
 * disclosed on the page itself ("Registry published", in the Verification Information
 * section) rather than buried here, because a recruiter filing this page deserves to
 * know how fresh the answer behind it is. Two timestamps that mean different things,
 * both labelled for what they are.
 *
 * ═══ H-10: THE CLOCK IS READ AFTER MOUNT, NOT DURING RENDER ═══════════════════
 *
 * `new Date()` during render is the textbook hydration mismatch: the server renders
 * one instant, the client renders another milliseconds later, and React throws. The
 * server renders `fallback`; the effect replaces it after mount. That is also why
 * `suppressHydrationWarning` is NOT used — there is no mismatch to suppress, because
 * both sides render the same tree.
 *
 * The one-frame delay is free: this is not the LCP element and nothing below it moves
 * (the fallback and the timestamp occupy the same row).
 *
 * Locale is the READER'S here, deliberately inverting `certificate-info.tsx`'s pinned
 * `en-GB`/UTC. That formatter is pinned because it renders a FACT ABOUT THE RECORD
 * that must read identically for everyone and must match the paper. This renders a
 * fact about the reader's own session, so their locale and their zone are the correct
 * ones — and there is no hydration risk in doing so, because the server never renders
 * this string at all.
 */
export function VerifiedOn({ fallback = '—' }: VerifiedOnProps) {
  const [verifiedAt, setVerifiedAt] = useState<Date | null>(null);

  useEffect(() => {
    setVerifiedAt(new Date());
  }, []);

  if (!verifiedAt) {
    // No `dateTime` — there is no instant to encode yet, and an empty <time> is
    // invalid. A plain span is the honest placeholder.
    return <span className="text-body text-ink">{fallback}</span>;
  }

  return (
    <time dateTime={verifiedAt.toISOString()} className="text-body text-ink">
      {verifiedAt.toLocaleString(undefined, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })}
    </time>
  );
}
