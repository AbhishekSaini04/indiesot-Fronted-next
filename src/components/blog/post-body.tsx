import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * Only these link targets render as links. Anything else (`javascript:`, `data:`,
 * `//evil.example`) renders as plain text, so a slip in a post body can never run code.
 */
const SAFE_EXTERNAL = /^(https?:\/\/|mailto:|tel:)/i;
const SAFE_INTERNAL = /^\/(?!\/)|^#/;

/** Inline: **bold** and [text](href). Nothing else, so post bodies stay plain text. */
export function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) out.push(text.slice(last, index));
    const href = match[3] ?? '';
    if (match[1]) out.push(<strong key={index}>{match[1]}</strong>);
    else if (SAFE_INTERNAL.test(href))
      out.push(
        <Link key={index} href={href}>
          {match[2]}
        </Link>,
      );
    else if (SAFE_EXTERNAL.test(href))
      out.push(
        <a key={index} href={href} rel="noopener noreferrer">
          {match[2]}
        </a>,
      );
    else out.push(match[2]);
    last = index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Renders the light markdown in `BlogPost.body`. Blocks are separated by blank lines.
 * A block made only of `![alt](/path)` lines renders images: one alone full width,
 * several as a row of phone screenshots. */
export function PostBody({ body }: { readonly body: string }) {
  // A heading line followed directly by text (no blank line) starts its own block.
  const blocks = body
    .trim()
    .split(/\n\s*\n/)
    .flatMap((block) => {
      const [first, ...rest] = block.trim().split('\n');
      return first!.startsWith('#') && rest.length > 0 ? [first!, rest.join('\n')] : [block];
    });
  return (
    <>
      {blocks.map((block, i) => {
        const text = block.trim();
        if (text.startsWith('### ')) return <h3 key={i}>{inline(text.slice(4))}</h3>;
        if (text.startsWith('## ')) return <h2 key={i}>{inline(text.slice(3))}</h2>;
        const lines = text.split('\n');
        // `![alt](/src)` lines: one alone is a full-width picture; several are a row of
        // phone screenshots.
        const images = lines.map((line) => /^!\[(.+?)\]\((\/(?!\/).+?)\)$/.exec(line.trim()));
        if (images.length === 1 && images[0]) {
          const [, alt, src] = images[0];
          return (
            <figure key={i} className="mx-auto my-8 max-w-lg">
              <Image
                src={src!}
                alt={alt!}
                width={1400}
                height={788}
                loading="lazy"
                sizes="(min-width: 640px) 512px, 92vw"
                className="m-0 h-auto w-full rounded-xl border border-line"
              />
            </figure>
          );
        }
        if (images.every(Boolean)) {
          return (
            <figure
              key={i}
              className={
                images.length >= 3
                  ? 'mx-auto my-8 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-3'
                  : 'mx-auto my-8 grid max-w-sm grid-cols-2 gap-4'
              }
            >
              {images.map((match) => (
                <Image
                  key={match![2]}
                  src={match![2]!}
                  alt={match![1]!}
                  width={540}
                  height={1080}
                  loading="lazy"
                  sizes={
                    images.length >= 3
                      ? '(min-width: 640px) 160px, 44vw'
                      : '(min-width: 640px) 184px, 44vw'
                  }
                  className="m-0 h-auto w-full rounded-xl border border-line"
                />
              ))}
            </figure>
          );
        }
        if (lines.every((line) => /^(- |\d+\. )/.test(line.trim()))) {
          const ordered = /^\d+\. /.test(lines[0]!.trim());
          const items = lines.map((line) => (
            <li key={line}>{inline(line.trim().replace(/^(- |\d+\. )/, ''))}</li>
          ));
          return ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>;
        }
        return <p key={i}>{inline(text.replace(/\n/g, ' '))}</p>;
      })}
    </>
  );
}
