'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { IconButton } from '@/components/ui/icon-button';
import { useMounted } from '@/hooks/use-mounted';

export interface ThemeToggleProps {
  readonly className?: string;
}

/**
 * PART4 (Utility Components). Client slot 2 of 9 (§13.5) — state, an event handler
 * and localStorage, via next-themes.
 *
 * THE HYDRATION PROBLEM, AND WHY THE PLACEHOLDER IS SHAPED LIKE THIS.
 *
 * `resolvedTheme` is undefined on the server and on the first client render: the
 * value lives in localStorage or the OS preference, neither of which exists during
 * SSR. Rendering a Sun and correcting it to a Moon on hydration is a mismatch and a
 * visible flash, so this is the one component PART7 permits to wait for mount.
 *
 * The placeholder is NOT `null`. Returning null would collapse a 44px control out
 * of the navbar and shift the layout on hydration — trading a flash for a CLS hit,
 * which is a worse bug on the metric PART6 actually budgets. Instead it renders the
 * real IconButton, disabled, with the same icon and the same box. Identical
 * geometry server and client; only the interactivity arrives late.
 *
 * `aria-hidden` on the placeholder keeps a screen reader from announcing a control
 * that does nothing yet — it appears in the accessibility tree only once it works.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  if (!mounted) {
    return (
      <span aria-hidden="true">
        <IconButton icon={Sun} label="Toggle theme" disabled className={className} />
      </span>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <IconButton
      icon={isDark ? Sun : Moon}
      // The label names the ACTION, not the current state. PART3 (Copywriting):
      // "Buttons should describe actions."
      label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={className}
    />
  );
}
