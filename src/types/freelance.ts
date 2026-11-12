/** A row in the services-and-pricing register. `from`/`time` null = not set yet. */
export interface ServiceRate {
  readonly id: string;
  readonly work: string;
  readonly includes: string;
  /** Display string, e.g. '₹15,000'. null renders "Quote after a call". */
  readonly from: string | null;
  /** Display string, e.g. '2–3 weeks'. null renders nothing. */
  readonly time: string | null;
}

export interface ProcessStep {
  readonly title: string;
  readonly body: string;
}

export interface Founder {
  readonly name: string;
  readonly role: string;
  /** Path under /public, e.g. '/brand/abhishek.jpg'. null shows a monogram. */
  readonly photo: string | null;
  readonly intro: readonly string[];
}

export interface Testimonial {
  readonly quote: string;
  readonly name: string;
  readonly business: string;
}
