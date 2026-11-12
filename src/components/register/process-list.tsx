import type { ProcessStep } from '@/types/freelance';

/** A real sequence, so it is numbered. */
export function ProcessList({ steps }: { readonly steps: readonly ProcessStep[] }) {
  return (
    <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span
            aria-hidden="true"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-margin-rule text-body font-bold text-ink tabular-nums"
          >
            {index + 1}
          </span>
          <div>
            <h3 className="text-h4 text-ink">{step.title}</h3>
            <p className="mt-1 text-body text-ink-muted">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
