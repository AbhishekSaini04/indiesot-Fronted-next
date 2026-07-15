import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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
