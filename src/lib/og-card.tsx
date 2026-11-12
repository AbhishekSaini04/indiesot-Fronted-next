import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { BRAND } from '@/constants/brand';
import { OG_TOKENS } from '@/constants/og-tokens';
import { SITE } from '@/lib/site';

export const OG_SIZE = { width: 1200, height: 630 };

const logoDataUri = `data:image/png;base64,${readFileSync(
  join(process.cwd(), 'public', 'brand', 'logo.png'),
).toString('base64')}`;

// Schibsted Grotesk, the site's own face (OFL, from @fontsource). Satori reads woff, not woff2.
const font = (weight: 400 | 800) =>
  readFileSync(
    join(process.cwd(), 'src', 'assets', 'fonts', `schibsted-grotesk-latin-${weight}-normal.woff`),
  );
const FONTS = [
  { name: 'Schibsted', data: font(400), weight: 400 as const, style: 'normal' as const },
  { name: 'Schibsted', data: font(800), weight: 800 as const, style: 'normal' as const },
];

/** The rupee sign is outside the Latin subset; spell it out on cards. */
const latin = (text: string) => text.replace(/₹\s?/g, 'Rs ');

const LOGO_WIDTH = 220;
const LOGO_HEIGHT = Math.round((LOGO_WIDTH * BRAND.logo.height) / BRAND.logo.width);

/**
 * The one social card layout: logo, a small label, the page's title, a line under it,
 * and where we are. Each route's `opengraph-image.tsx` passes its own words in.
 * Satori's built-in font has Latin only, so callers pass English text.
 */
export function ogCard({
  label,
  title,
  subtitle,
}: {
  readonly label: string;
  readonly title: string;
  readonly subtitle?: string;
}) {
  const titleSize = title.length > 60 ? 54 : title.length > 36 ? 64 : 76;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: OG_TOKENS.bg,
        padding: '64px 80px',
        fontFamily: 'Schibsted',
        borderTop: `16px solid ${OG_TOKENS.accent}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders raw <img> only */}
        <img src={logoDataUri} width={LOGO_WIDTH} height={LOGO_HEIGHT} alt="" />
        <div style={{ display: 'flex', fontSize: 28, color: OG_TOKENS.inkMuted }}>{label}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            fontSize: titleSize,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: -2,
            color: OG_TOKENS.ink,
            maxWidth: 1040,
          }}
        >
          {latin(title)}
        </div>
        {subtitle ? (
          <div
            style={{
              display: 'flex',
              marginTop: 24,
              fontSize: 30,
              lineHeight: 1.35,
              color: OG_TOKENS.inkMuted,
              maxWidth: 1000,
            }}
          >
            {latin(subtitle.length > 140 ? `${subtitle.slice(0, 137)}...` : subtitle)}
          </div>
        ) : null}
      </div>
      <div style={{ display: 'flex', fontSize: 26, color: OG_TOKENS.inkMuted }}>
        {`${SITE.postal.locality}, ${SITE.postal.region}   |   ${SITE.phone}`}
      </div>
    </div>,
    { ...OG_SIZE, fonts: FONTS },
  );
}
