/**
 * OPEN UNION. PART9 (Blog Standards) says "Recommended categories:" — advisory.
 * Compare `ProductStatus`, which the same document freezes with "Do not invent
 * additional statuses."
 *
 * Adding a member here is a routine PR. Adding a `ProductStatus` member is a
 * specification violation. Same document, two deliberately different strengths.
 */
export type BlogCategory =
  'Engineering' | 'AI' | 'ERP' | 'Mobile' | 'Cloud' | 'Architecture' | 'Company' | 'Guides';

export interface Author {
  readonly name: string;
  readonly role: string;
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: BlogCategory;
  /** PART4 (Blog Components): "Author metadata". */
  readonly author: Author;
  /** ISO 8601. */
  readonly publishedAt: string;
  readonly updatedAt?: string;
  /** PART4: "Reading time". Computed from the body, never asserted. */
  readonly readingMinutes: number;
  /** PART5 (Blog): "Featured"; FIGMA_BLUEPRINT: "Featured post". */
  readonly featured: boolean;
  /**
   * Authored, not computed. `BlogRepository.getRelated()` resolves these.
   * No document specifies a similarity algorithm, and inventing one for three
   * articles is a speculative abstraction.
   */
  readonly relatedSlugs: readonly string[];
  /** Light markdown: blank-line paragraphs, '## ' / '### ' headings, '- ' lists, **bold**,
   * [text](/link), and blocks of ![alt](/image) lines. */
  readonly body: string;
  /** Set for posts not written in English, e.g. 'hi'. */
  readonly lang?: string;
  /** English title for the social card when `title` is not in Latin script. */
  readonly ogTitle?: string;
}
