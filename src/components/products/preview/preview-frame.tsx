import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

export type PreviewFrameVariant = 'browser' | 'app' | 'device';

export interface PreviewFrameProps {
  readonly variant: PreviewFrameVariant;
  readonly title: string;
  readonly children: ReactNode;
  readonly className?: string;
}

/**
 * The chrome around a dashboard preview. Server Component, CSS only.
 *
 * `variant="device"` is the load-bearing one: Print360 is a React Native app, and
 * without a device frame it would have become a bespoke `Print360Preview`. It is
 * the single place this abstraction would break if the variant didn't exist — which
 * is exactly why it exists.
 *
 * The frame is chrome, so it is `aria-hidden` at the `DashboardPreview` level; the
 * `title` here is a visual affordance (a browser tab, an app title bar), not an
 * accessible name. The meaning lives in the `<figcaption>`.
 *
 * `--radius-2xl` for browser/app (dashboard mockups, per the token comment) and
 * `--radius-xl` doubled up for the device — a phone is rounder than a window.
 */
function BrowserChrome({ title }: { readonly title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-bg-subtle px-3 py-2">
      {/* Traffic lights. Monochrome --line rather than the platform's red/amber/green:
          three saturated dots would be the only unexplained colour in the system. */}
      <span className="flex gap-1">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-2 rounded-full bg-line" />
        ))}
      </span>
      <span className="ml-2 flex-1 truncate rounded-sm bg-surface px-2 py-1 text-caption text-ink-subtle">
        {title}
      </span>
    </div>
  );
}

function AppChrome({ title }: { readonly title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line bg-bg-subtle px-3 py-2">
      <span className="text-caption font-medium text-ink">{title}</span>
    </div>
  );
}

export function PreviewFrame({ variant, title, children, className }: PreviewFrameProps) {
  if (variant === 'device') {
    return (
      <div
        className={cn(
          'mx-auto w-full max-w-narrow overflow-hidden rounded-2xl border-4 border-line bg-surface',
          className,
        )}
      >
        {/* The notch. Pure affordance — it is what makes the frame read as a phone
            rather than a narrow window. */}
        <div className="flex justify-center bg-bg-subtle py-2">
          <span className="h-1 w-16 rounded-full bg-line" />
        </div>
        {children}
      </div>
    );
  }

  return (
    <div
      className={cn('w-full overflow-hidden rounded-2xl border border-line bg-surface', className)}
    >
      {variant === 'browser' ? <BrowserChrome title={title} /> : <AppChrome title={title} />}
      {children}
    </div>
  );
}
