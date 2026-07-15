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
    forbidden: ['@/content/*', '@/lib/*', '@/components/*', '@/hooks/*', '@/utils/*'],
    message: 'F1: src/types is the leaf contract. It imports nothing.',
  },
  {
    files: ['src/utils/**'],
    forbidden: ['@/content/*', '@/lib/*', '@/components/*', '@/hooks/*', 'next', 'next/*'],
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
    files: ['src/components/ui/**'],
    forbidden: ['@/content/*', '@/lib/repositories/*'],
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

const eslintConfig = [
  {
    ignores: ['.next/**', 'out/**', 'build/**', 'node_modules/**', 'next-env.d.ts'],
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
    ignores: ['src/lib/site.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Literal[value=/^https?:\\u002F\\u002F/]',
          message: 'F8: never hardcode a domain. Use absoluteUrl() from @/lib/url (PART6).',
        },
        {
          selector: 'Literal[value=/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/]',
          message: 'F9: never use a raw hex value in a component. Use a design token (PART10).',
        },
      ],
    },
  },
];

export default eslintConfig;
