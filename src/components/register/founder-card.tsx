import Image from 'next/image';

import type { Founder } from '@/types/freelance';
import { cn } from '@/utils/cn';

export interface FounderCardProps {
  readonly founder: Founder;
  readonly city?: string;
  readonly availability?: string;
  readonly size?: 'sm' | 'lg';
}

/** Photo (only once there is a real one), name, role, place, availability. */
export function FounderCard({ founder, city, availability, size = 'sm' }: FounderCardProps) {
  return (
    <div>
      {founder.photo ? (
        <Image
          src={founder.photo}
          alt={`${founder.name}, ${founder.role}`}
          width={256}
          height={256}
          className={cn(size === 'lg' ? 'size-32' : 'size-16', 'mb-4 rounded-full object-cover')}
        />
      ) : null}
      <p className="text-h4 text-ink">{founder.name}</p>
      <p className="text-small text-ink-muted">{founder.role}</p>
      {city ? <p className="text-small text-ink-muted">{city}</p> : null}
      {availability ? (
        <p className="mt-3 flex items-start gap-2 text-small font-medium text-ink">
          <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-success" />
          {availability}
        </p>
      ) : null}
    </div>
  );
}
