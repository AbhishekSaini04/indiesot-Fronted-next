import { Inter, Space_Grotesk } from 'next/font/google';

/**
 * Exactly two families, exactly the weights PART3 names. PART3: "No additional font
 * families." PART6: "display: swap / Preload automatically."
 *
 * Both are attached as CSS variables on <html> rather than as class names on
 * <body>: Next only preloads fonts used by the rendered route, so attaching the
 * display face at the root makes it preload consistently on every route rather than
 * flip-flopping. `globals.css` maps these onto --font-sans / --font-display.
 */
export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});
