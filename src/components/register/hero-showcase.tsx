'use client';

import { Fragment, useState } from 'react';

import { PhoneCarousel, type PhoneSlide } from '@/components/register/phone-carousel';
import type { RegisterNote } from '@/content/hero-notes';

export interface ShowcaseSlide extends PhoneSlide {
  readonly note: RegisterNote;
}

/** `~~x~~` -> struck-through x. */
function ink(text: string) {
  return text
    .split(/(~~.+?~~)/)
    .map((part, i) =>
      part.startsWith('~~') ? (
        <s key={i}>{part.slice(2, -2)}</s>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    );
}

/**
 * The register page and the phone, kept in step: as the phone moves to a project,
 * the page beside it shows how that same work was done on paper.
 */
export function HeroShowcase({ slides }: { readonly slides: readonly ShowcaseSlide[] }) {
  const [index, setIndex] = useState(0);
  const note = slides[index]?.note ?? slides[0]!.note;

  return (
    <div className="relative mx-auto h-[24rem] w-full max-w-xl sm:h-[30rem]">
      <div
        aria-hidden="true"
        className="register-page absolute top-0 left-0 w-[86%] -rotate-3 overflow-hidden rounded-md pt-10 pb-6"
      >
        <div key={index} className="note-in">
          <div className="line" style={{ fontWeight: 700 }}>
            <span>{note.title}</span>
          </div>
          {note.lines.map(([left, right], i) => (
            <div key={i} className="line">
              <span>{ink(left)}</span>
              {right ? <span>{ink(right)}</span> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute right-3 bottom-0 w-[42%] max-w-[15rem] rotate-3">
        <PhoneCarousel slides={slides} onChange={setIndex} />
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 60"
        className="absolute right-[38%] bottom-[18%] w-24 text-gold sm:w-28"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      >
        <path d="M6 10 C 40 0, 80 10, 104 44" />
        <path d="M86 42 L 106 48 L 108 28" />
      </svg>
    </div>
  );
}
