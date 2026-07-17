import type { NextConfig } from 'next';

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
