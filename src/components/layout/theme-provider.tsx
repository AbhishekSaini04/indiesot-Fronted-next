'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ReactNode } from 'react';

export interface ThemeProviderProps {
  readonly children: ReactNode;
}

/**
 * PULLED FORWARD FROM PHASE 2 — recorded as a deviation in PROGRESS.md.
 *
 * IMPLEMENTATION_PLAN §12.3 assigns this file to Phase 2 (Application Shell), but
 * Phase 1's exit criteria depend on it: PART4 requires the kitchen sink to render
 * every primitive in light and dark, and ThemeToggle is one of those primitives.
 * Without a provider mounted, `useTheme().setTheme` is a no-op and ThemeToggle
 * ships as dead code — which PART14 gates on ("No dead code") and MASTER_PROMPT
 * forbids. Phase 2 now consumes this file rather than authoring it.
 *
 * This is the ONE sanctioned non-leaf Client Component (§13.2). It wraps `children`
 * but renders no UI of its own, so no Server Component is pulled into the client
 * bundle by it — `children` arrive already rendered.
 *
 * `attribute="class"` is required, not cosmetic: globals.css §2 declares the dark
 * tokens on `.dark`, and `@custom-variant dark (&:where(.dark, .dark *))` keys the
 * `dark:` variant to that class. `attribute="data-theme"` would silently disable
 * the entire dark theme.
 *
 * `disableTransitionOnChange` suppresses the cross-fade of every `transition-colors`
 * on the page when the theme flips — without it, switching theme animates several
 * hundred elements at once, which reads as jank rather than polish.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
