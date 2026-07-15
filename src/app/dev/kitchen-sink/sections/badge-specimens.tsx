import { Tag } from 'lucide-react';

import { Specimen, SpecimenRow, SpecimenStack } from '@/app/dev/kitchen-sink/specimen';
import { Badge } from '@/components/ui/badge';
import { PRODUCT_STATUSES } from '@/constants/product-status';

/**
 * PART4 (Badge) caps this component at three uses: product status, blog category,
 * technology tag. All three are below; there is no fourth.
 *
 * The status row iterates PRODUCT_STATUSES rather than listing four literals, so a
 * status added to the frozen union appears here automatically instead of being
 * quietly missing from the only page that would have caught it.
 */
export function BadgeSpecimens() {
  return (
    <SpecimenStack>
      <SpecimenRow title="status — icon + label carry the meaning, never colour alone">
        {PRODUCT_STATUSES.map((status) => (
          <Specimen key={status} label={status}>
            <Badge variant="status" status={status}>
              {status}
            </Badge>
          </Specimen>
        ))}
      </SpecimenRow>

      <SpecimenRow title="category">
        <Specimen label="blog category">
          <Badge variant="category">Engineering</Badge>
        </Specimen>
        <Specimen label="category + icon">
          <Badge variant="category" icon={Tag}>
            Architecture
          </Badge>
        </Specimen>
      </SpecimenRow>

      <SpecimenRow title="tech">
        <Specimen label="technology tags">
          <Badge variant="tech">PostgreSQL</Badge>
          <Badge variant="tech">React Native</Badge>
          <Badge variant="tech">Prisma</Badge>
        </Specimen>
      </SpecimenRow>
    </SpecimenStack>
  );
}
