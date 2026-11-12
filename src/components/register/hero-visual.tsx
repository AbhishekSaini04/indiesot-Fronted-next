import { PhoneCarousel } from '@/components/register/phone-carousel';
import { products } from '@/content/products';

/**
 * The hero's picture, and the whole pitch in one glance: a handwritten register
 * page (the way most small businesses run today) with a phone in front of it that
 * cycles through the software we have built. The page and arrow are decorative.
 */
const slides = products
  .filter((product) => product.screenshots?.mobile)
  .map((product) => ({
    slug: product.slug,
    name: product.name,
    src: product.screenshots!.mobile!,
  }));

export function HeroVisual() {
  return (
    <div className="relative mx-auto h-[24rem] w-full max-w-xl sm:h-[30rem]">
      <div
        aria-hidden="true"
        className="register-page absolute top-0 left-0 w-[86%] -rotate-3 overflow-hidden rounded-md pt-10 pb-6"
      >
        <div className="line" style={{ fontWeight: 700 }}>
          <span>हिसाब · 12/11</span>
        </div>
        <div className="line">
          <span>दूध — Sharma ji</span>
          <span>32.5 L</span>
        </div>
        <div className="line">
          <span>FAT 4.2 SNF 8.5</span>
          <span>
            <s>1456</s> 1462
          </span>
        </div>
        <div className="line">
          <span>Redmi screen — Rohit</span>
          <span>₹1,200 baaki</span>
        </div>
        <div className="line">
          <span>
            <s>Advance mila</s>
          </span>
          <span>?</span>
        </div>
        <div className="line">
          <span>Class 7 fees — 14 pending</span>
        </div>
        <div className="line">
          <span>Pinki ka bill — WhatsApp pe</span>
          <span>dhundo!!</span>
        </div>
        <div className="line">
          <span>
            Stock: charger <s>23</s> 19
          </span>
        </div>
      </div>

      <div className="absolute right-3 bottom-0 w-[42%] max-w-[15rem] rotate-3">
        <PhoneCarousel slides={slides} />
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
