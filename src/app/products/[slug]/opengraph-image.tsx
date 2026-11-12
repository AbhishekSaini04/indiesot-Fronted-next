import { OG_SIZE, ogCard } from '@/lib/og-card';
import { products } from '@/content/products';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'IndieSoft project';

interface Props {
  readonly params: Promise<{ readonly slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return ogCard({
    label: product?.group === 'product' ? 'Business software by IndieSoft' : 'Built by IndieSoft',
    title: product?.name ?? 'IndieSoft',
    subtitle: product ? `${product.summary} Built with ${product.tech.join(', ')}.` : undefined,
  });
}
