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
  const activeSlide = slides[index] ?? slides[0]!;
  const note = activeSlide.note;

  return (
    <div className="relative mx-auto h-[24rem] w-full max-w-xl sm:h-[30rem]">
      <div
        aria-hidden="true"
        className="register-page absolute top-0 right-0 w-[82%] rotate-3 overflow-hidden rounded-md pt-7 pb-6 sm:left-0 sm:right-auto sm:w-[86%] sm:-rotate-3 sm:pt-10"
      >
        <div key={index} className="note-in">
          <p className="px-14 pb-1 text-[0.7rem] font-bold tracking-[0.14em] uppercase opacity-65 sm:pb-2">
            Before: {activeSlide.name}
          </p>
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

      <div className="absolute bottom-0 left-3 z-10 w-[45%] max-w-[15rem] -rotate-3 sm:right-3 sm:left-auto sm:w-[42%] sm:rotate-3">
        <PhoneCarousel slides={slides} onChange={setIndex} />
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 120 60"
        className="pointer-events-none absolute bottom-[18%] left-[36%] z-20 w-24 -scale-x-100 text-gold sm:right-[38%] sm:left-auto sm:w-28 sm:scale-x-100"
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
