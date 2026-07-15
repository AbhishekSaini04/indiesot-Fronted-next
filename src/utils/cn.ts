type ClassValue = string | number | null | undefined | false;

/**
 * Join conditional class names.
 *
 * Hand-rolled: `clsx` is ten lines of work, and the dependency ledger's first
 * question is "Can this be built easily?" PART4's Component API Rules mandate
 * "Accept className" on every component, so a joiner is genuinely required.
 *
 * NOTE the deliberate narrowing versus clsx: this accepts a flat variadic list of
 * scalars only. `cn('a', cond && 'b')` works; `cn(['a', 'b'])` and `cn({ a: true })`
 * do NOT. Engineers with clsx muscle memory will reach for the object form.
 *
 * There is no Tailwind conflict resolution here (`tailwind-merge` is ~7 kB gz in the
 * client bundle against roughly 10 kB of headroom). A caller passing `className="px-8"`
 * to a Button whose variant sets `px-4` gets source-order roulette rather than the
 * override they intended — and the design-system answer to that is a `size` prop, not
 * a merge library papering over an API violation. If real conflict pain surfaces in the
 * kitchen sink, add `tailwind-merge` alone (never `clsx`) with an ADR.
 */
export function cn(...inputs: ClassValue[]): string {
  let out = '';
  for (const input of inputs) {
    if (!input && input !== 0) continue;
    out = out ? `${out} ${String(input)}` : String(input);
  }
  return out;
}
