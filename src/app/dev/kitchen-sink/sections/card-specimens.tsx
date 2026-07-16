import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, type CardVariant } from '@/components/ui/card';
import { Heading } from '@/components/ui/heading';

const VARIANTS: readonly CardVariant[] = ['outlined', 'elevated', 'subtle'];

/**
 * The elevation mapping (ADR-008) is what this section exists to prove, and the
 * proof only works side by side.
 *
 * Watch `elevated` across the two panes: in light it lifts via `shadow-sm` on a
 * white surface; in dark the shadow is `0 0 #0000` and the lift comes entirely from
 * the slate-900 → slate-800 ramp. Same class, two mechanisms. If a future change
 * puts a visible drop shadow on the dark card, this is where it shows up.
 *
 * The `elevated` card also carries `data-elevated`, which re-points `--accent` to
 * `--accent-hover` inside dark — so the accent text below is the token doing its
 * job, not a hardcoded variant. Compare its blue against the outlined card's.
 */
export function CardSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="variants">
        {/* Sized by the grid, not by the card. A fixed width off the scale would not
            compile at all — the spacing scale is closed at 32 — and it would also be
            a lie: every card on the real site takes its width from the grid that
            holds it. (The utility is not named here; the CONTINUE.md sweep greps
            source text and would flag this prose as a real off-scale use.) */}
        <div className="grid w-full gap-4 sm:grid-cols-3">
          {VARIANTS.map((variant) => (
            <Specimen key={variant} label={variant}>
              <Card variant={variant} className="w-full">
                <p className="text-h4 text-ink">Dairy360</p>
                <p className="mt-2 text-small text-ink-muted">
                  Multi-tenant dairy ERP covering collection, analytics and payments.
                </p>
                <p className="mt-3 text-small text-accent">--accent on this surface</p>
              </Card>
            </Specimen>
          ))}
        </div>
      </SpecimenRow>

      <SpecimenRow title="interactive — hover is colour only, never shadow">
        <div className="grid w-full gap-4 sm:grid-cols-3">
          {VARIANTS.map((variant) => (
            <Specimen key={variant} label={`${variant} · interactive`}>
              <Card variant={variant} interactive className="w-full">
                <p className="text-h4 text-ink">Print360</p>
                <p className="mt-2 text-small text-ink-muted">
                  Hover me: --surface → --surface-hover, --line → --line-interactive.
                </p>
              </Card>
            </Specimen>
          ))}
        </div>
      </SpecimenRow>

      <SpecimenRow title="composition — the base beneath every card on the site">
        <Specimen label="Card + Heading + Badge + Button" className="w-full max-w-narrow">
          <Card variant="outlined" className="w-full">
            <div className="flex items-start justify-between gap-3">
              <Heading level={4}>Nexora</Heading>
              <Badge variant="status" status="In Development">
                In Development
              </Badge>
            </div>
            <p className="mt-3 text-small text-ink-muted">
              Admissions, attendance, examination and communication for schools.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge variant="tech">Next.js</Badge>
              <Badge variant="tech">PostgreSQL</Badge>
            </div>
            <Button variant="secondary" size="sm" className="mt-5">
              Read case study
            </Button>
          </Card>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
