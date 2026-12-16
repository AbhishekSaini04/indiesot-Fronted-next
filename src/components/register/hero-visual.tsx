import { HeroShowcase } from '@/components/register/hero-showcase';
import { heroNotes } from '@/content/hero-notes';
import { products } from '@/content/products';

/**
 * The hero's picture: a handwritten register page beside a phone. The phone cycles
 * through the software we have built; the page shows how each one's work looked on
 * paper before. Projects without a written note are left out.
 */
const slides = products
  .filter(
    (product) =>
      !product.isCollegeProject && product.screenshots?.mobile && heroNotes[product.slug],
  )
  .map((product) => ({
    slug: product.slug,
    name: product.name,
    src: product.screenshots!.mobile!,
    note: heroNotes[product.slug]!,
  }));

export function HeroVisual() {
  return <HeroShowcase slides={slides} />;
}
