import type { ReactNode } from 'react';

import { Container } from '@/components/ui/container';

export interface RegisterRowProps {
  readonly id?: string;
  /** The row's name in the margin. Rendered as the section's h2 unless `index` is given. */
  readonly label?: string;
  /** Short supporting fact under the label, e.g. "2 projects". */
  readonly meta?: string;
  /** Custom margin content (the hero uses it for the founder card). */
  readonly index?: ReactNode;
  readonly children: ReactNode;
}

/** One ruled row of the register: index in the margin, entry to its right. */
export function RegisterRow({ id, label, meta, index, children }: RegisterRowProps) {
  const headingId = id ? `${id}-title` : undefined;
  return (
    <section id={id} aria-labelledby={label ? headingId : undefined}>
      <Container size="wide">
        <div className="register-row">
          <div className="register-index">
            <div className="register-sticky">
              {index ?? (
                <>
                  <h2 id={headingId} className="text-h4 text-ink">
                    {label}
                  </h2>
                  {meta ? <p className="mt-1 text-small text-ink-muted">{meta}</p> : null}
                </>
              )}
            </div>
          </div>
          <div className="register-entry">{children}</div>
        </div>
      </Container>
    </section>
  );
}
