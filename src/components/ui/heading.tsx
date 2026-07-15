import type { ElementType, ReactNode } from 'react';

import { Eyebrow } from '@/components/ui/eyebrow';
import { cn } from '@/utils/cn';

/** PART4 (Heading): "level (h1-h6)". */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingAlign = 'left' | 'center';

/**
 * The type scale stops at h4 — PART3 lists ten steps and only four are headings.
 * Levels 5 and 6 exist for document outline correctness (PART4: "Maintain heading
 * hierarchy") and reuse the h4 step; going deeper than four visual tiers would mean
 * inventing font sizes, which PART3 forbids outright.
 *
 * These utilities are the ONLY sanctioned way to set a font size. There is no
 * `text-[42px]` escape hatch — globals.css §7 exists precisely to remove it.
 */
const LEVEL_STYLES: Record<HeadingLevel, string> = {
  1: 'text-h1',
  2: 'text-h2',
  3: 'text-h3',
  4: 'text-h4',
  5: 'text-h4',
  6: 'text-h4',
};

export interface HeadingProps {
  readonly level: HeadingLevel;
  /** PART4 (Hero): the accent label above the title. Rendered via `Eyebrow`. */
  readonly eyebrow?: string;
  readonly subtitle?: string;
  readonly align?: HeadingAlign;
  /**
   * Decouples the visual step from the semantic tag. PART4: "One H1 per page.
   * Maintain heading hierarchy." A section that must be an `<h2>` for the outline
   * but should read at the h1 step passes `level={1} as="h2"` rather than
   * misusing the tag.
   */
  readonly as?: ElementType;
  readonly id?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

/**
 * Heading + optional eyebrow and subtitle, as one block. Server Component.
 *
 * The three parts ship together because their spacing relationship is part of the
 * design system, not the page's business: an eyebrow 12px above a title and a
 * subtitle 16px below it is a decision made once here, not re-litigated per route.
 */
export function Heading({
  level,
  eyebrow,
  subtitle,
  align = 'left',
  as,
  id,
  className,
  children,
}: HeadingProps) {
  const Tag: ElementType = as ?? (`h${level}` as ElementType);
  const centered = align === 'center';

  return (
    <div className={cn(centered && 'text-center', className)}>
      {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
      <Tag id={id} className={cn(LEVEL_STYLES[level], 'text-ink')}>
        {children}
      </Tag>
      {subtitle ? (
        <p className={cn('mt-4 max-w-narrow text-body-lg text-ink-muted', centered && 'mx-auto')}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
