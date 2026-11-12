import { Kalam, Schibsted_Grotesk } from 'next/font/google';

/** One family for display and text: a newspaper grotesk with real weight range. */
export const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-schibsted',
  display: 'swap',
});

/** Ballpoint handwriting for the hero's register page. Has Devanagari too. */
export const kalam = Kalam({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '700'],
  variable: '--font-kalam',
  display: 'swap',
});
