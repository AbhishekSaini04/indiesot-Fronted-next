import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// eslint-config-next 15.5.20 ships eslintrc-style configs only (index.js /
// core-web-vitals.js / typescript.js) with no flat-config export, so the shareable
// configs are bridged through FlatCompat. This is the mechanism create-next-app
// itself generates for Next 15.
const compat = new FlatCompat({ baseDirectory: __dirname });

/**
 * Layer rules — the forbidden-edge table (IMPLEMENTATION_PLAN §9a).
 * Each block restricts what a directory is allowed to import, turning the
 * architecture into a build failure rather than a code-review opinion.
 *
 * Note: `no-restricted-imports` patterns do not match relative paths, so the
 * `@/*` alias is mandatory for every cross-directory import.
 */
const layers = [
  {
    files: ['src/types/**'],
    forbidden: ['@/content/*', '@/data/*', '@/lib/*', '@/components/*', '@/hooks/*', '@/utils/*'],
    message: 'F1: src/types is the leaf contract. It imports nothing.',
  },
  {
    files: ['src/utils/**'],
    forbidden: [
      '@/content/*',
      '@/data/*',
      '@/lib/*',
      '@/components/*',
      '@/hooks/*',
      'next',
      'next/*',
    ],
    message:
      'F2: src/utils must stay pure. Anything framework- or project-aware belongs in src/lib.',
  },
  {
    files: ['src/content/**'],
    forbidden: ['@/components/*', '@/lib/*', '@/hooks/*'],
    message:
      'F3: content is data. It may import types and constants only, so a CMS swap replaces the source alone.',
  },
  {
    /**
     * F3b — `src/data/**` is the RECORD layer, on the same terms as `src/content/**`.
     *
     * ═══ THIS BLOCK EXISTS BECAUSE ITS ABSENCE WAS A HOLE, NOT A GAP ═══════════
     *
     * `src/data/` is new (the certificate registry). Until this block, NO `files:`
     * glob matched it and NO forbid list named `@/data/*` — so `src/data/` could have
     * imported components, and `components/ui/**` could have imported the certificate
     * registry directly, both with lint green. That is the exact edge F4 exists to
     * forbid, reachable by a path F4 never mentioned.
     *
     * The subtlety worth stating once: **every forbid list here is an allowlist by
     * omission.** A rule that names `@/content/*` does not cover `@/data/*`; adding a
     * top-level directory silently widens what every other layer may import. So the
     * new directory gets its own block AND `@/data/*` is appended to the four lists
     * that already exclude `@/content/*` — F1, F2, F4 and F5. One without the other
     * is half a rule.
     *
     * Records, not copy — which is why `src/data/` rather than folding certificates
     * into `src/content/`. Content is prose a CMS would own; the registry is issued
     * credentials. The owner authors this file by hand, one object per certificate,
     * and asked for it by that name.
     */
    files: ['src/data/**'],
    forbidden: ['@/components/*', '@/lib/*', '@/hooks/*', '@/content/*'],
    message:
      'F3b: src/data holds records. It may import types and constants only — the same contract as src/content.',
  },
  {
    files: ['src/components/ui/**'],
    forbidden: ['@/content/*', '@/data/*', '@/lib/repositories/*'],
    message: 'F4: UI primitives are content-independent. Pass data in as props.',
  },
  {
    files: ['src/lib/repositories/**'],
    forbidden: ['@/components/*', '@/hooks/*'],
    message: 'F5: repositories must not depend on the view layer.',
  },
  {
    // F7 permits `@/types` only: importing a type is a contract, not behaviour, and
    // §23.5's own reference implementation imports SiteConfig. Everything else —
    // helpers, content, components — is behaviour and belongs elsewhere (lib/url.ts).
    files: ['src/lib/site.ts'],
    forbidden: ['@/content/*', '@/lib/*', '@/components/*', '@/hooks/*', '@/utils/*'],
    message: 'F7: site.ts is configuration only. Helpers go in lib/url.ts.',
  },
];

/**
 * F8 and F9, extracted so the two blocks below can grant a NARROW exemption — F9
 * alone for `og-tokens.ts` — instead of ignoring both rules for a file that only
 * needs one of them relaxed.
 */
const F8_NO_HARDCODED_DOMAIN = {
  selector: 'Literal[value=/^https?:\\u002F\\u002F/]',
  message: 'F8: never hardcode a domain. Use absoluteUrl() from @/lib/url (PART6).',
};

const F9_NO_RAW_HEX = {
  selector: 'Literal[value=/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
  message: 'F9: never use a raw hex value in a component. Use a design token (PART10).',
};

const eslintConfig = [
  {
    // `.next-verify/**` is the isolated verification build (see next.config.ts's
    // `distDir`). Build output is not source and must never be linted — without this
    // entry `eslint .` walks the emitted webpack chunks and reports on them.
    ignores: [
      '.next/**',
      '.next-verify/**',
      'out/**',
      'build/**',
      'node_modules/**',
      'next-env.d.ts',
    ],
  },

  ...compat.extends('next/core-web-vitals', 'next/typescript'),

  ...layers.map(({ files, forbidden, message }) => ({
    files,
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: forbidden.map((group) => ({ group: [group], message })) },
      ],
    },
  })),

  {
    // F8 + F9 — literals that must not exist outside their one legal home.
    // src/lib/site.ts is the only module allowed to name a URL (it holds the
    // development-only localhost fallback).
    files: ['src/**/*.{ts,tsx}'],
    // content/products.ts holds external project links (live sites, GitHub);
    // content/navigation.ts holds the footer's social profile links.
    ignores: [
      'src/lib/site.ts',
      'src/constants/og-tokens.ts',
      'src/content/products.ts',
      'src/content/navigation.ts',
    ],
    rules: {
      'no-restricted-syntax': ['error', F8_NO_HARDCODED_DOMAIN, F9_NO_RAW_HEX],
    },
  },

  {
    /**
     * `og-tokens.ts` is F9's ONE legal home, and this exemption is structural rather
     * than a convenience — §16.6: "the only places in the codebase where a hex
     * literal is legitimate."
     *
     * Two consumers cannot read a CSS custom property and therefore cannot use a
     * design token: **Satori** (behind `ImageResponse`) implements a CSS subset with
     * no custom properties, and a **JSON manifest** has no stylesheet at all. F9's
     * message says "in a component" and the rule's scope is the whole of `src/`, so
     * it fires on the very module the plan mandates to satisfy it. The rule is right
     * in general and over-broad here, exactly as F8 is right in general and wrong for
     * `constants/schema.ts`'s vocabulary IRI.
     *
     * **F9 ONLY.** F8 still binds this file — a token module has no business naming a
     * domain, and `site.ts`'s blanket `ignores` entry is broader than it needs to be
     * for reasons that do not apply here. Granting the narrower exemption keeps the
     * grant honest: the hexes are the point, a URL would be a mistake.
     */
    files: ['src/constants/og-tokens.ts'],
    rules: {
      'no-restricted-syntax': ['error', F8_NO_HARDCODED_DOMAIN],
    },
  },
];

export default eslintConfig;
