import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV !== 'production';
const isPreview = process.env.VERCEL_ENV === 'preview';

/**
 * Content-Security-Policy. The site loads code from itself and Google Analytics only,
 * and talks to Web3Forms (contact form) and Google Analytics. Anything else a browser
 * is asked to run, frame or send data to is refused.
 *
 * `'unsafe-inline'` in script-src: the pages are statically generated, and Next's
 * bootstrap, next-themes' no-flash script and the GA init are inline. A nonce would
 * force every page to render per request. Inline scripts are all our own; there is no
 * user content that reaches the DOM as HTML.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ''}${isPreview ? ' https://vercel.live' : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self' data:",
  `connect-src 'self' https://formspree.io https://api.web3forms.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com${isPreview ? ' https://vercel.live wss://ws-us3.pusher.com' : ''}`,
  `frame-src ${isPreview ? "'self' https://vercel.live" : "'self'"}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  // Clickjacking: no other site may put these pages in a frame (old browsers).
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  /**
   * `.next` unless told otherwise — and the override exists because sharing one build
   * directory between two Next processes CORRUPTS IT.
   *
   * `next dev` and `next build` both own `.next`, and neither coordinates. Running a
   * production build while a dev server is watching leaves the dev server requiring
   * chunks the build has replaced: `Cannot find module './331.js'`,
   * `Cannot find module './vendor-chunks/next-themes.js'`,
   * `Cannot read properties of undefined (reading '/_app')`. Every route 500s,
   * including ones nobody touched, and the errors point at webpack rather than at the
   * cause — so the natural reaction is to go hunting for an application bug that does
   * not exist. The only fix is `rm -rf .next` and a restart of whatever was watching.
   *
   * So: verification builds get their own directory and leave a running dev server
   * alone.
   *
   *   NEXT_DIST_DIR=.next-verify npx next build
   *   NEXT_DIST_DIR=.next-verify npx next start -p 3999
   *
   * The default is untouched, so `npm run dev`/`build` behave exactly as before and no
   * deploy target needs to know this option exists.
   */
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    const removedProductSlugs = [
      'schemme',
      'chatters',
      'usa-explorex',
      'student-management-system',
    ];
    return [
      ...removedProductSlugs.map((slug) => ({
        source: `/products/${slug}`,
        destination: '/products',
        permanent: true,
      })),
      {
        source: '/industries/school-erp-software',
        destination: '/industries',
        permanent: true,
      },
      {
        source: '/blog/school-erp-features-checklist',
        destination: '/blog',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  experimental: {
    serverActions: {
      // The only Server Action takes one short field. The default limit is 1 MB.
      bodySizeLimit: '8kb',
    },
  },
  typescript: {
    // The quality gate runs `tsc --noEmit` separately; never silence type errors here.
    ignoreBuildErrors: false,
  },
  eslint: {
    // The quality gate runs `eslint .` separately.
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
