import Image from 'next/image';

import { RegisterRow } from '@/components/register/register-row';
import type { Founder } from '@/types/freelance';
import { cn } from '@/utils/cn';

export interface FounderCardProps {
  readonly founder: Founder;
  readonly city?: string;
  readonly availability?: string;
  readonly size?: 'sm' | 'lg';
  /** Public profiles shown under the name, e.g. LinkedIn and GitHub. */
  readonly links?: readonly { readonly label: string; readonly href: string }[];
}

/** Photo (only once there is a real one), name, role, place, availability. */
export function FounderCard({ founder, city, availability, size = 'sm', links }: FounderCardProps) {
  return (
    <div>
      {founder.photo ? (
        <Image
          src={founder.photo}
          alt={`${founder.name}, ${founder.role}`}
          width={256}
          height={256}
          loading="lazy"
          sizes={size === 'lg' ? '128px' : '64px'}
          className={cn(size === 'lg' ? 'size-32' : 'size-16', 'mb-4 rounded-full object-cover')}
        />
      ) : null}
      <p className="text-h4 text-ink">{founder.name}</p>
      <p className="text-small text-ink-muted">{founder.role}</p>
      {city ? <p className="text-small text-ink-muted">{city}</p> : null}
      {links?.length ? (
        <ul className="mt-3 flex gap-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-(--touch-target-min) items-center text-small font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {availability ? (
        <p className="mt-3 flex items-start gap-2 text-small font-medium text-ink">
          <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-success" />
          {availability}
        </p>
      ) : null}
    </div>
  );
}

/** Shared `#founder` register row used on `/` and `/about`. */
export function FounderRow({ founder, city, links }: FounderCardProps) {
  return (
    <RegisterRow id="founder" label="Founder" meta="Direct founder-led delivery">
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div>
            <h3 className="text-h2 text-ink">{founder.name}</h3>
            <p className="mt-1 text-body font-medium text-ink-muted">
              {city ? `${founder.role} · ${city}` : founder.role}
            </p>
          </div>
          {links?.length ? (
            <ul className="flex items-center gap-5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-(--touch-target-min) items-center text-small font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="mt-5 flex flex-col gap-4">
          {founder.intro.map((paragraph) => (
            <p key={paragraph} className="text-body-lg text-ink-muted">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </RegisterRow>
  );
}
