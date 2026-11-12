import { homeHero } from '@/content/freelance';
import { OG_SIZE, ogCard } from '@/lib/og-card';
import { SITE } from '@/lib/site';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = SITE.defaultTitle;

export default function Image() {
  return ogCard({
    label: 'Software development company',
    title: homeHero.title,
    subtitle: 'Web development, mobile apps, ERP, UI/UX design and AI videos.',
  });
}
