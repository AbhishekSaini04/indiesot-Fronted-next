import type { ProductStatus } from '@/types/product';

/**
 * A node in PART3's mandated Signature Element: "IndieSoft ↓ Dairy360 ↓ Print360 ↓
 * Nexora."
 *
 * NOT `ProductSummary`. The root node is IndieSoft — the company, which has no
 * slug, no status and no dashboard — so a product type cannot describe it without
 * every field becoming optional, at which point the type stops saying anything. The
 * visualization needs a label, a status and somewhere to go; that is all this is.
 *
 * `status` and `href` are optional for exactly one node: the root.
 */
export interface EcosystemNodeData {
  readonly label: string;
  readonly status?: ProductStatus;
  /** Absent on the root — IndieSoft is not a page you navigate to from its own hero. */
  readonly href?: string;
}
