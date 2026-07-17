/**
 * BRAND RASTER GENERATOR — §16.9's "raster path", taken at last.
 *
 * `manifest.ts` and `icon.svg` both deferred this with the same reason: generating
 * branded rasters from a PLACEHOLDER is how a placeholder becomes the brand. The
 * official mark landed (OQ-9, owner-supplied 2026-07-17), so the deferral expires and
 * this script is what §16.9 always said would replace it.
 *
 * ═══ ONE SOURCE, MANY RASTERS — AND WHY THE OUTPUTS ARE COMMITTED ══════════════
 *
 * `public/favicon.png` is the owner's master and the ONLY input. Everything below is
 * derived from it, so the mark cannot drift between the tab, the installed app, the
 * navbar and the OG card — there is one artwork and one script.
 *
 * The outputs are COMMITTED, and `sharp` is a devDependency, not a dependency. The
 * build must not depend on a native binary that ships prebuilt binaries per platform
 * and per libc: `next build` on Vercel would then be one `sharp` postinstall failure
 * away from a red deploy, to regenerate six files that never change between commits.
 * PART9's dependency policy is explicit about not buying that. Run this by hand when
 * the master changes: `npm run brand:assets`.
 *
 * ═══ WHAT THIS SCRIPT MAY AND MAY NOT DO TO THE ARTWORK ════════════════════════
 *
 * PART3: "Never distort, stretch, rotate, add shadows, or change colors."
 *
 * It TRIMS uniform white canvas, SCALES proportionally, PADS onto a field, and
 * UNMATTES the white background to alpha. Not one of those alters the mark: trimming
 * removes empty canvas, proportional scaling preserves every ratio, and the unmatte
 * is arithmetic that is EXACTLY invertible against white (see `unmatteWhite`).
 *
 * It does NOT recolour, redraw, restretch or invent a dark variant. The mark is a
 * light-mode asset — measured, not assumed: its navy (#103090, 10.3k px) and its
 * near-black (#101010, 2.6k px) score 1.50:1 and 1.12:1 on the dark theme's `--bg`.
 * Dark mode composites it on its own white field instead; see `--brand-plate` in
 * globals.css §1 and `logo.tsx`. A recoloured logo would be a different logo.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = resolve(ROOT, 'public/favicon.png');

const OUT_BRAND = resolve(ROOT, 'public/brand');
const OUT_APP = resolve(ROOT, 'src/app');

/**
 * The divider bar in the lockup sits at x=100..106 — measured, and it is the widest
 * vertical rule in the artwork. Everything left of the first gap (x=67..99) is the
 * "i" monogram. Slicing at 99 and then trimming is what makes the crop DERIVED rather
 * than a hand-tuned magic box: if the master is ever re-exported at another scale,
 * `.trim()` still finds the true edges and only this one number needs a second look.
 */
const MONOGRAM_SLICE_WIDTH = 99;

/** Near-white tolerance. The master's field is a clean 255,255,255 on all four corners. */
const TRIM_THRESHOLD = 10;

/**
 * The monogram fills 80% of the icon's height, centred, on a white field.
 *
 * It is a TALL, NARROW glyph — 64×174 after trimming, a 0.37 aspect — so height is the
 * binding dimension and the side margins fall out of the aspect ratio rather than
 * being chosen. 80% is the standard icon safe area and it is what keeps the mark off
 * the rounded corners below.
 */
const ICON_FILL = 0.8;

/**
 * Android's maskable spec: the safe zone is a circle of 80% DIAMETER, so a mark may
 * only occupy the square inscribed in that circle — a factor of 0.8/√2 ≈ 0.566.
 * Using 0.8 here (the `any` figure) is THE classic maskable bug: the launcher crops a
 * circle and eats the glyph's head and foot, and nothing in CI ever says so.
 */
const MASKABLE_FILL = 0.566;

/** The field the mark is composited onto. The master's own background — not a choice. */
const WHITE = { r: 255, g: 255, b: 255, alpha: 1 };

/**
 * PALETTE PNG AT **256** COLOURS — and the number is measured, not idiomatic.
 *
 * The mark is vector-derived flat colour (navy, near-black, gold) plus antialiasing,
 * which is the exact shape a palette encoder is good at: 47.3 kB -> 17.8 kB for the
 * lockup and 46.2 kB -> 17.3 kB for the icon — a 62% cut on assets fetched on every
 * cold visit and then cached immutably forever.
 *
 * DO NOT LOWER `colors` TO BUY MORE. It looks free and it is not — measured by
 * recompositing each candidate over both surfaces the logo sits on (`--bg` #F8FAFC
 * and `--brand-plate` #FFFFFF) and diffing against the unquantised original:
 *
 *   colors=256 -> max channel delta  21, mean 0.238, 0.04% of channels off by >8
 *   colors=128 -> max channel delta 167, mean 1.123, 3.43% of channels off by >8
 *
 * 128 is 90% smaller and visibly wrong. The cliff is alpha: a palette PNG stores one
 * alpha per palette entry (tRNS), so the unmatte's antialiased alpha ramp has to fit
 * in the same budget as the colours, and at 128 it doesn't — the edges band. 256 is
 * the last rung where the error stays under a rounding step across 99.96% of the
 * image. `verify-brand-assets.mjs` holds that line as an assertion.
 *
 * `effort: 10` is encode-time only. This script runs by hand; it costs nothing that
 * matters and buys the smallest file the quantiser can find.
 */
const PNG_OPTS = { compressionLevel: 9, palette: true, colors: 256, effort: 10 };

/**
 * WHITE → ALPHA, and it is exactly invertible rather than a threshold key.
 *
 * A binary key (`alpha = isWhite ? 0 : 255`) throws away the antialiasing and returns
 * a jagged mark. This instead treats every pixel as the composite it is —
 * `c = fg·α + 255·(1−α)` — and solves for both, taking `α = 1 − min(r,g,b)`. That is
 * exact for any colour whose darkest channel is 0, which covers the entire palette:
 * navy #103090 → b-channel 0x90 recovers cleanly, gold #b08020 → b-channel 0x20, and
 * the near-black #101010 → 0x10.
 *
 * THE ARITHMETIC is exact to ≤1/255 per channel. THE FILE is not, and the difference
 * is `PNG_OPTS` above, not this function: the 256-colour palette is what takes the
 * round-trip to a max of 21/255 on 0.04% of channels (mean 0.238). Both numbers are
 * asserted by `verify-brand-assets.mjs`, which checks the encoded file — the thing
 * that actually ships — rather than the buffer this returns.
 *
 * The edges keep their antialiasing either way, and on the two surfaces this logo ever
 * sits on — `--bg` (#F8FAFC) and `--brand-plate` (#FFFFFF) — the residual is invisible.
 *
 * WHY UNMATTE AT ALL, given the master is already white-on-white: the page is #F8FAFC,
 * NOT #FFFFFF. Shipping the master as-is paints a pure-white rectangle on a slate-50
 * page — a faint but real box around the logo, on every page, in the navbar. The
 * unmatte is what removes the box.
 */
function unmatteWhite(rgb, width, height) {
  const out = Buffer.alloc(width * height * 4);

  for (let i = 0, o = 0; o < out.length; i += 3, o += 4) {
    const r = rgb[i];
    const g = rgb[i + 1];
    const b = rgb[i + 2];

    const white = Math.min(r, g, b);
    const alpha = 255 - white;

    if (alpha === 0) continue; // fully transparent; Buffer.alloc already zeroed it

    out[o] = Math.round(((r - white) * 255) / alpha);
    out[o + 1] = Math.round(((g - white) * 255) / alpha);
    out[o + 2] = Math.round(((b - white) * 255) / alpha);
    out[o + 3] = alpha;
  }

  return out;
}

/** Trim the uniform white canvas, then lift the white field to alpha. */
async function trimmedTransparent(pipeline) {
  const { data, info } = await pipeline
    .trim({ background: WHITE, threshold: TRIM_THRESHOLD })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rgba = unmatteWhite(data, info.width, info.height);

  return sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png(
    PNG_OPTS,
  );
}

/**
 * An SVG rounded rect used as a mask. 22% of the edge — the radius `app/icon.svg`
 * chose (rx=14 on a 64 field, 21.9%) and the one thing worth keeping from the
 * provisional mark, so the tab icon's silhouette does not change shape on the day the
 * real artwork lands.
 */
function roundedMask(size) {
  const r = Math.round(size * 0.22);
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
      `<rect width="${size}" height="${size}" rx="${r}" ry="${r}" fill="#fff"/></svg>`,
  );
}

/**
 * Compose the monogram into a square icon on a white field.
 *
 * `rounded` cuts the corners to transparent — right for a browser tab, where a hard
 * white square reads as a sticker on dark chrome.
 *
 * `rounded: false` is MANDATORY for the Apple touch icon and the maskable icon, and
 * for opposite reasons. iOS composites an apple-touch-icon's alpha against BLACK
 * before applying its own squircle, so transparent corners ship four black triangles.
 * Android applies its own mask and needs the full bleed to cut from.
 */
async function squareIcon(monogram, size, { fill = ICON_FILL, rounded = false }) {
  const target = Math.round(size * fill);
  const mark = await sharp(monogram)
    .resize({ height: target, fit: 'inside', withoutEnlargement: false })
    .toBuffer();

  const field = sharp({
    create: { width: size, height: size, channels: 4, background: WHITE },
  }).composite([{ input: mark, gravity: 'center' }]);

  if (!rounded) return field.png(PNG_OPTS).toBuffer();

  return field
    .composite([
      { input: mark, gravity: 'center' },
      { input: roundedMask(size), blend: 'dest-in' },
    ])
    .png(PNG_OPTS)
    .toBuffer();
}

/**
 * WRITE THE ENCODED BYTES, DO NOT HAND THEM BACK TO SHARP.
 *
 * `sharp(buffer).toFile(path)` looks like a save and is a RE-ENCODE: it decodes the
 * PNG and writes a new one with DEFAULT options, silently discarding `PNG_OPTS`. That
 * shipped once already — every asset here was 60% larger than it should have been
 * (logo 28.8 kB against 18.2 kB, icon 30.4 kB against 17.5 kB) and nothing showed it,
 * because the output was a valid, correct-looking PNG at every checkpoint. The bug was
 * only visible in `ls -la`.
 *
 * `writeFile` writes the bytes the encoder produced. `sharp(buf).metadata()` below is
 * a read, not a pipeline, so it is safe.
 */
async function emit(path, buffer, label) {
  await writeFile(path, buffer);
  const { width, height } = await sharp(buffer).metadata();
  const kb = `${(buffer.length / 1024).toFixed(1)} kB`;
  console.log(
    `  ✓ ${path
      .slice(ROOT.length + 1)
      .replace(/\\/g, '/')
      .padEnd(36)} ${`${width}×${height}`.padEnd(9)} ${kb.padStart(8)}  ${label}`,
  );
}

async function main() {
  await mkdir(OUT_BRAND, { recursive: true });

  const master = sharp(SOURCE);
  const { width, height } = await master.metadata();
  console.log(`source  public/favicon.png  ${width}×${height}\n`);

  // ── 1. The lockup: the full mark, trimmed and unmatted. Navbar, footer, drawer,
  //       OG card, and Organization.logo all read this one file.
  const lockup = await (await trimmedTransparent(sharp(SOURCE))).toBuffer();
  await emit(resolve(OUT_BRAND, 'logo.png'), lockup, 'lockup, transparent');

  // ── 2. The monogram: everything left of the divider bar, trimmed. Transparent, so
  //       every icon below can put it on whatever field that surface requires.
  //
  //       The slice is materialised to a buffer BEFORE trimming, rather than chained.
  //       sharp applies extract and trim in its own fixed internal order, not chain
  //       order, so `.extract().trim()` in one pipeline throws `bad extract area`.
  //       Two pipelines is the unambiguous spelling, and it is also the readable one.
  const slice = await sharp(SOURCE)
    .extract({ left: 0, top: 0, width: MONOGRAM_SLICE_WIDTH, height })
    .png()
    .toBuffer();
  const monogram = await (await trimmedTransparent(sharp(slice))).toBuffer();
  await emit(resolve(OUT_BRAND, 'monogram.png'), monogram, 'icon-only, transparent');

  // ── 3. The browser tab. `app/icon.png` is a Next file convention: it emits the
  //       <link rel="icon"> itself, with a content-hashed, immutable-cached URL.
  await emit(
    resolve(OUT_APP, 'icon.png'),
    await squareIcon(monogram, 512, { rounded: true }),
    'browser tab, rounded',
  );

  // ── 4. iOS. 180×180 is the size iOS actually asks for; opaque, per the note above.
  await emit(
    resolve(OUT_APP, 'apple-icon.png'),
    await squareIcon(monogram, 180, { rounded: false }),
    'iOS — opaque, iOS mattes alpha to black',
  );

  // ── 5 & 6. PWA `purpose: any`. 192 is the installability floor; 512 is what the
  //          splash screen and the install prompt scale from.
  for (const size of [192, 512]) {
    await emit(
      resolve(OUT_BRAND, `icon-${size}.png`),
      await squareIcon(monogram, size, { rounded: true }),
      'PWA, purpose=any',
    );
  }

  // ── 7. PWA `purpose: maskable`. Full bleed, mark inside the 80%-diameter circle.
  await emit(
    resolve(OUT_BRAND, 'icon-maskable-512.png'),
    await squareIcon(monogram, 512, { fill: MASKABLE_FILL, rounded: false }),
    'PWA, purpose=maskable, 56.6% safe zone',
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
