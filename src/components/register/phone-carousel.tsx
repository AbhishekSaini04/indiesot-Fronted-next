'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface PhoneSlide {
  readonly slug: string;
  readonly name: string;
  readonly src: string;
}

const INTERVAL_MS = 3000;
/** After a swipe or tap, wait this long before auto-play moves again. */
const PAUSE_AFTER_TOUCH_MS = 6000;

/**
 * A phone screen that cycles through our projects. Native scroll-snap does the
 * swiping (so it works with a finger, trackpad and keyboard); a timer only nudges the
 * scroll position. Each slide links to its project page. Auto-play is off for people
 * who ask for reduced motion.
 */
export function PhoneCarousel({
  slides,
  onChange,
}: {
  readonly slides: readonly PhoneSlide[];
  /** Called with the slide index whenever the visible slide changes. */
  readonly onChange?: (index: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      const el = track.current;
      if (!el || Date.now() < pausedUntil.current) return;
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const pause = () => {
    pausedUntil.current = Date.now() + PAUSE_AFTER_TOUCH_MS;
  };

  const goTo = (i: number) => {
    pause();
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects we built"
      className="relative overflow-hidden rounded-[2rem] border-[10px] border-ink bg-ink shadow-lg dark:border-bg-inverse"
    >
      <div
        ref={track}
        onScroll={(event) => {
          const el = event.currentTarget;
          const next = Math.round(el.scrollLeft / el.clientWidth);
          if (next !== index) {
            setIndex(next);
            onChange?.(next);
          }
        }}
        onPointerDown={pause}
        onTouchStart={pause}
        onWheel={pause}
        onFocus={pause}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {slides.map((slide, i) => (
          <Link
            key={slide.slug}
            href={`/products/${slide.slug}`}
            aria-label={`${slide.name}: see the project`}
            className="relative block w-full shrink-0 snap-start"
            draggable={false}
          >
            <Image
              src={slide.src}
              alt=""
              width={585}
              height={1266}
              priority={i === 0}
              loading={i === 0 ? undefined : 'lazy'}
              sizes="240px"
              draggable={false}
              className="aspect-[585/1266] w-full object-cover object-top"
            />
          </Link>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-3 pt-10 pb-3 text-center">
        <p aria-live="polite" className="text-small font-semibold text-white">
          {slides[index]?.name}
        </p>
        <div className="pointer-events-auto mt-2 flex justify-center gap-0">
          {slides.map((slide, i) => (
            <button
              key={slide.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${slide.name}`}
              aria-current={i === index}
              className="flex size-6 items-center justify-center"
            >
              <span
                className={
                  i === index
                    ? 'block h-[6px] w-3 rounded-full bg-gold'
                    : 'block size-[6px] rounded-full bg-white/60'
                }
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
