import Link from 'next/link';

import { landingPages, landingPath } from '@/content/landing';
import type { ServiceRate } from '@/types/freelance';

export interface PricingTableProps {
  readonly rates: readonly ServiceRate[];
  readonly paymentTerms: string | null;
}

/** The ledger itself: what you get, where it starts, how long it usually takes. */
export function PricingTable({ rates, paymentTerms }: PricingTableProps) {
  const showTime = rates.some((rate) => rate.time);
  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="visually-hidden">Services and starting prices</caption>
        <thead className="hidden md:table-header-group">
          <tr className="border-b-2 border-ink text-small text-ink-muted">
            <th scope="col" className="py-3 pr-6 font-semibold">
              Work
            </th>
            <th scope="col" className="py-3 pr-6 font-semibold">
              What you get
            </th>
            <th scope="col" className="py-3 pr-6 text-right font-semibold whitespace-nowrap">
              Starts at
            </th>
            {showTime ? (
              <th scope="col" className="py-3 text-right font-semibold whitespace-nowrap">
                Usually takes
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rates.map((rate) => (
            <tr
              key={rate.id}
              className="grid grid-cols-[1fr_auto] gap-x-4 border-b border-line py-5 md:table-row md:py-0"
            >
              <th
                scope="row"
                className="text-h4 text-ink md:py-6 md:pr-6 md:align-top md:whitespace-nowrap"
              >
                {(() => {
                  const page = landingPages.find(
                    (item) => item.kind === 'service' && item.rateId === rate.id,
                  );
                  return page ? (
                    <Link
                      href={landingPath(page)}
                      className="decoration-margin-rule decoration-2 underline-offset-4 hover:underline"
                    >
                      {rate.work}
                    </Link>
                  ) : (
                    rate.work
                  );
                })()}
              </th>
              <td className="col-span-2 row-start-2 mt-2 max-w-prose text-body text-ink-muted md:mt-0 md:py-6 md:pr-6 md:align-top">
                {rate.includes}
              </td>
              <td className="col-start-2 row-start-1 text-right md:py-6 md:pr-6 md:align-top md:whitespace-nowrap">
                {rate.from ? (
                  <span className="text-h4 text-ink whitespace-nowrap">{rate.from}</span>
                ) : (
                  <span className="text-small text-ink-muted">Quote after a call</span>
                )}
              </td>
              {showTime ? (
                <td className="col-span-2 mt-1 text-small text-ink-muted md:mt-0 md:py-6 md:text-right md:align-top md:whitespace-nowrap">
                  {rate.time ?? ''}
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 max-w-narrow text-small text-ink-muted">
        Every project starts with a free call and a written quote, so you know the cost before any
        work begins.{paymentTerms ? ` ${paymentTerms}` : ''}
      </p>
    </div>
  );
}
