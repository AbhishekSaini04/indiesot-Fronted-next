/**
 * BRAND RASTER VERIFIER — the assertions `generate-brand-assets.mjs` makes in prose.
 *
 * The generator's comments claim four things that are easy to write and easy to be
 * wrong about, and every one of them fails SILENTLY: a broken unmatte ships a haloed
 * logo, an alpha'd apple-icon ships four black triangles on the iOS home screen, and
 * a maskable icon outside the safe circle ships a decapitated glyph on Android. None
 * of those turn a build red. Every one is arithmetic, so it can simply be checked.
 *
 * Run: `npm run brand:verify` — after `npm run brand:assets`, and in the pre-launch
 * gate. It exits non-zero on any failure.
 */
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

// Imported, not re-stated: this file's entire job is to prove `brand.ts` tells the
// truth, so reading a second copy of the numbers would prove nothing. Node >=22.18
// strips types natively and `brand.ts` is a dependency-free `as const` object, so it
// loads with no build step and no path-alias resolution.
import { BRAND } from '../src/constants/brand.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const p = (rel) => resolve(ROOT, rel);

/** A `/brand/x.png` public URL -> the file on disk that serves it. */
const fromPublic = (src) => p(`public${src}`);

let failures = 0;

function check(name, pass, detail) {
  console.log(`${pass ? '  ✓' : '  ✗'} ${name}${detail ? `  — ${detail}` : ''}`);
  if (!pass) failures++;
}

/**
 * Tolerances for the unmatte + palette round-trip. Both are MEASURED ceilings with a
 * little headroom, not round numbers picked to make the test pass:
 *
 *   observed: max 21/255, mean 0.238, 0.04% of channels off by >8
 *
 * They exist to catch two specific regressions, both of which look fine in a diff:
 * dropping `PNG_OPTS.colors` to 128 (max leaps to 167 — banded edges), and replacing
 * `unmatteWhite`'s arithmetic with a threshold key (every antialiased edge goes
 * jagged). Either one would sail past `tsc`, `eslint` and `next build`.
 */
const MAX_CHANNEL_DELTA = 24;
const MAX_MEAN_DELTA = 0.5;

/**
 * THE LOGO SURVIVES THE ROUND TRIP — the generator's central claim, checked on the
 * ENCODED FILE rather than on the arithmetic.
 *
 * Recomposite `logo.png` over white and diff it against the trimmed master. The
 * unmatte itself is exact (≤1/255); everything above that is the 256-colour palette.
 * Checking the shipped bytes is the point — it covers the maths AND the encoder, and
 * the encoder is the half that has a knob someone will be tempted to turn.
 */
async function verifyUnmatteRoundTrip() {
  const master = await sharp(p('public/favicon.png'))
    .trim({ background: { r: 255, g: 255, b: 255, alpha: 1 }, threshold: 10 })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const recomposited = await sharp(p('public/brand/logo.png'))
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .raw()
    .toBuffer({ resolveWithObject: true });

  if (
    master.info.width !== recomposited.info.width ||
    master.info.height !== recomposited.info.height
  ) {
    check(
      'unmatte round-trip',
      false,
      `size drift ${master.info.width}×${master.info.height} vs ${recomposited.info.width}×${recomposited.info.height}`,
    );
    return;
  }

  let maxDelta = 0;
  let sum = 0;
  let over8 = 0;
  for (let i = 0; i < master.data.length; i++) {
    const d = Math.abs(master.data[i] - recomposited.data[i]);
    if (d > maxDelta) maxDelta = d;
    sum += d;
    if (d > 8) over8++;
  }
  const mean = sum / master.data.length;
  const pctOver8 = (over8 / master.data.length) * 100;

  check(
    `unmatte + palette round-trip stays within ${MAX_CHANNEL_DELTA}/255`,
    maxDelta <= MAX_CHANNEL_DELTA,
    `max ${maxDelta}/255`,
  );
  check(
    `round-trip mean error stays under ${MAX_MEAN_DELTA}/255`,
    mean <= MAX_MEAN_DELTA,
    `mean ${mean.toFixed(3)}/255, ${pctOver8.toFixed(2)}% of channels off by >8`,
  );
}

/** iOS mattes an apple-touch-icon's alpha against BLACK. Any alpha is four black corners. */
async function verifyAppleIconOpaque() {
  const meta = await sharp(p('src/app/apple-icon.png')).metadata();
  const { data } = await sharp(p('src/app/apple-icon.png'))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let transparent = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] < 255) transparent++;

  check(
    'apple-icon.png is 180×180',
    meta.width === 180 && meta.height === 180,
    `${meta.width}×${meta.height}`,
  );
  check('apple-icon.png is fully opaque', transparent === 0, `${transparent} translucent px`);
}

/**
 * Android crops a maskable icon to a circle of 80% diameter. Anything outside the
 * inscribed square (80%/√2 ≈ 56.6% of the edge) is at risk of the crop.
 */
async function verifyMaskableSafeZone() {
  const file = p('public/brand/icon-maskable-512.png');
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;

  // The field is white; the mark is the ink. Find the ink's bounding box.
  let minX = W,
    minY = H,
    maxX = -1,
    maxY = -1;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  // Every ink corner must sit inside the 80%-diameter circle centred on the icon.
  const cx = W / 2;
  const cy = H / 2;
  const safeRadius = W * 0.4; // 80% diameter => 40% radius
  const corners = [
    [minX, minY],
    [maxX, minY],
    [minX, maxY],
    [maxX, maxY],
  ];
  const worst = Math.max(...corners.map(([x, y]) => Math.hypot(x - cx, y - cy)));

  check('maskable-512 is 512×512', W === 512 && H === 512, `${W}×${H}`);
  check(
    'maskable-512 mark sits inside the 80% safe circle',
    worst <= safeRadius,
    `furthest ink corner ${worst.toFixed(1)}px vs safe radius ${safeRadius}px`,
  );
}

/**
 * `brand.ts` DOES NOT LIE — every path it names exists, and every dimension it
 * declares is the file's real one.
 *
 * This is the check that earns the literals in that module. `next/image` reserves the
 * logo's box from `BRAND.logo.width/height`; if the master is ever re-exported at a
 * different size and only the generator is re-run, those numbers go stale and the
 * navbar renders a subtly squashed mark with a wrong-sized gap beside it. Nothing
 * type-checks that — a number is a number. This does.
 */
async function verifyConstants() {
  for (const [name, asset] of [
    ['BRAND.logo', BRAND.logo],
    ['BRAND.monogram', BRAND.monogram],
  ]) {
    try {
      const meta = await sharp(fromPublic(asset.src)).metadata();
      check(
        `${name} declares ${asset.width}×${asset.height}`,
        meta.width === asset.width && meta.height === asset.height,
        `file is ${meta.width}×${meta.height}  (${asset.src})`,
      );
    } catch {
      check(`${name} -> ${asset.src}`, false, 'MISSING');
    }
  }

  for (const [name, icon] of Object.entries(BRAND.pwa)) {
    const [w, h] = icon.sizes.split('x').map(Number);
    try {
      const meta = await sharp(fromPublic(icon.src)).metadata();
      check(
        `BRAND.pwa.${name} declares sizes="${icon.sizes}"`,
        meta.width === w && meta.height === h,
        `file is ${meta.width}×${meta.height}  (${icon.src})`,
      );
    } catch {
      check(`BRAND.pwa.${name} -> ${icon.src}`, false, 'MISSING');
    }
  }
}

/**
 * The two Next file conventions. They are NOT in `BRAND` — nothing imports them, the
 * framework discovers them by filename — so nothing else would notice their absence
 * until the favicon quietly stopped rendering.
 */
async function verifyFileConventions() {
  for (const [rel, size] of [
    ['src/app/icon.png', 512],
    ['src/app/apple-icon.png', 180],
  ]) {
    try {
      const meta = await sharp(p(rel)).metadata();
      check(
        `${rel} is ${size}×${size}`,
        meta.width === size && meta.height === size,
        `${meta.width}×${meta.height}`,
      );
    } catch {
      check(`${rel} exists`, false, 'MISSING');
    }
  }
}

console.log('constants (src/constants/brand.ts vs the real files)');
await verifyConstants();
console.log('\nnext file conventions');
await verifyFileConventions();
console.log('\nunmatte');
await verifyUnmatteRoundTrip();
console.log('\napple touch icon');
await verifyAppleIconOpaque();
console.log('\nmaskable safe zone');
await verifyMaskableSafeZone();

console.log(failures === 0 ? '\nAll brand asset checks passed.' : `\n${failures} check(s) FAILED.`);
process.exitCode = failures === 0 ? 0 : 1;
