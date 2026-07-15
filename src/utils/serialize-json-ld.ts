/**
 * The JSON-LD escaping choke point. This fixes a LIVE bug, not a hypothetical.
 *
 * React escapes text children (`&` → `&amp;`), and `<script>` is an HTML RAW-TEXT
 * element, so the parser never decodes those entities back. The two facts compose
 * into silent data corruption: ship `"Cloud & DevOps"` naively and every crawler
 * reads `Cloud &amp; DevOps`. That is not a contrived string — `Cloud & DevOps` is
 * one of the six service groups verbatim, and it is in the `/services` meta
 * description too.
 *
 * A `<`-only escape — the obvious defensive move, aimed at `</script>` breakout —
 * does NOT fix it.
 *
 * Escaping all five characters to `\uXXXX` does three things at once: it neutralises
 * `</script>` breakout, it leaves React nothing to escape (so the children and
 * `dangerouslySetInnerHTML` paths become byte-identical), and it satisfies PART6's
 * "No dangerouslySetInnerHTML unless audited" by avoiding the API entirely. The
 * escapes are valid JSON and parse back to the original characters, so the crawler
 * reads exactly `Cloud & DevOps`.
 *
 * Pure — imports nothing from content, site or next. Hence `utils/`, not `lib/`.
 */

// U+2028 / U+2029 are written as escape sequences, never as literals. Two reasons,
// both load-bearing:
//   1. A literal U+2028 inside a regex literal is a SyntaxError — it is a
//      LineTerminator in the JS grammar, so it closes the literal.
//   2. They are invisible in an editor and get silently normalised to spaces by
//      formatters and tooling.
// They are valid in JSON strings but are line terminators to older JS parsers —
// a legacy hazard, and cheap to close while we are here.
const SEP_LINE = '\u2028';
const SEP_PARA = '\u2029';

const HTML_UNSAFE = new RegExp(`[<>&${SEP_LINE}${SEP_PARA}]`, 'g');

const ESCAPES: Readonly<Record<string, string>> = {
  '<': '\\u003c',
  '>': '\\u003e',
  '&': '\\u0026',
  [SEP_LINE]: '\\u2028',
  [SEP_PARA]: '\\u2029',
};

/**
 * `JSON.stringify` with every HTML-significant character unicode-escaped.
 *
 * The `?? c` fallback is unreachable — `HTML_UNSAFE` matches exactly the five keys
 * of `ESCAPES` — but `noUncheckedIndexedAccess` types the lookup as `string |
 * undefined` and it is not the compiler's job to know the regex and the record
 * agree. Returning the character unchanged is the only correct thing to do if they
 * ever stop agreeing, so the fallback is right on its merits as well as typed.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(HTML_UNSAFE, (character) => ESCAPES[character] ?? character);
}
